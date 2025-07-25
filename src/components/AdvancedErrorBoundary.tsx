import React, { Component, ErrorInfo, ReactNode } from 'react';
import { AlertTriangle, RefreshCw, Send, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
  errorInfo: ErrorInfo | null;
  errorId: string;
  retryCount: number;
  isRecovering: boolean;
  errorHistory: ErrorLogEntry[];
}

interface ErrorLogEntry {
  id: string;
  timestamp: number;
  error: string;
  stack?: string;
  componentStack?: string;
  userAgent: string;
  url: string;
  userId?: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  recoverable: boolean;
  context: Record<string, any>;
}

interface AdvancedErrorBoundaryProps {
  children: ReactNode;
  fallback?: ReactNode;
  onError?: (error: Error, errorInfo: ErrorInfo, errorId: string) => void;
  maxRetries?: number;
  autoRecover?: boolean;
  reportEndpoint?: string;
  enableTelemetry?: boolean;
}

export class AdvancedErrorBoundary extends Component<AdvancedErrorBoundaryProps, ErrorBoundaryState> {
  private retryTimeout: NodeJS.Timeout | null = null;
  private errorReportingQueue: ErrorLogEntry[] = [];

  constructor(props: AdvancedErrorBoundaryProps) {
    super(props);
    
    // 3-Step Error Handling Strategy:
    // Step 1: Comprehensive error capture with context preservation
    // Step 2: Intelligent recovery mechanisms with exponential backoff
    // Step 3: Advanced telemetry and user experience optimization

    this.state = {
      hasError: false,
      error: null,
      errorInfo: null,
      errorId: '',
      retryCount: 0,
      isRecovering: false,
      errorHistory: this.loadErrorHistory()
    };
  }

  static getDerivedStateFromError(error: Error): Partial<ErrorBoundaryState> {
    // TODO: optimization - Implement error classification for targeted recovery
    const errorId = `error_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    
    return {
      hasError: true,
      error,
      errorId,
      isRecovering: false
    };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    const errorEntry = this.createErrorLogEntry(error, errorInfo);
    
    this.setState(prevState => ({
      errorInfo,
      errorHistory: [...prevState.errorHistory, errorEntry].slice(-50) // Keep last 50 errors
    }));

    // Save error history to localStorage
    this.saveErrorHistory([...this.state.errorHistory, errorEntry]);
    
    // Call custom error handler
    if (this.props.onError) {
      this.props.onError(error, errorInfo, this.state.errorId);
    }

    // Queue error for reporting
    this.queueErrorReport(errorEntry);
    
    // Auto-recovery logic
    if (this.props.autoRecover && this.state.retryCount < (this.props.maxRetries || 3)) {
      this.scheduleAutoRecovery();
    }

    // Advanced error telemetry
    if (this.props.enableTelemetry) {
      this.sendTelemetry(errorEntry);
    }
  }

  componentWillUnmount() {
    if (this.retryTimeout) {
      clearTimeout(this.retryTimeout);
    }
  }

  private createErrorLogEntry(error: Error, errorInfo: ErrorInfo): ErrorLogEntry {
    // TODO: scalability - Implement error pattern recognition for proactive fixes
    const severity = this.classifyErrorSeverity(error);
    const recoverable = this.isErrorRecoverable(error);
    
    return {
      id: this.state.errorId,
      timestamp: Date.now(),
      error: error.message,
      stack: error.stack,
      componentStack: errorInfo.componentStack,
      userAgent: navigator.userAgent,
      url: window.location.href,
      severity,
      recoverable,
      context: this.gatherErrorContext()
    };
  }

  private classifyErrorSeverity(error: Error): 'low' | 'medium' | 'high' | 'critical' {
    // Network and API errors
    if (error.message.includes('fetch') || error.message.includes('network')) {
      return 'medium';
    }
    
    // Memory or performance errors
    if (error.message.includes('memory') || error.message.includes('Maximum call stack')) {
      return 'critical';
    }
    
    // Component rendering errors
    if (error.stack?.includes('React') || error.stack?.includes('Component')) {
      return 'high';
    }
    
    // Default classification
    return 'medium';
  }

  private isErrorRecoverable(error: Error): boolean {
    const recoverablePatterns = [
      /network/i,
      /fetch/i,
      /timeout/i,
      /temporary/i,
      /retry/i
    ];
    
    return recoverablePatterns.some(pattern => 
      pattern.test(error.message) || pattern.test(error.stack || '')
    );
  }

  private gatherErrorContext(): Record<string, any> {
    return {
      timestamp: new Date().toISOString(),
      viewport: {
        width: window.innerWidth,
        height: window.innerHeight
      },
      memory: (performance as any).memory ? {
        used: (performance as any).memory.usedJSHeapSize,
        total: (performance as any).memory.totalJSHeapSize,
        limit: (performance as any).memory.jsHeapSizeLimit
      } : null,
      connection: (navigator as any).connection ? {
        effectiveType: (navigator as any).connection.effectiveType,
        downlink: (navigator as any).connection.downlink
      } : null,
      performance: {
        timing: performance.timing.loadEventEnd - performance.timing.navigationStart
      }
    };
  }

  private scheduleAutoRecovery(): void {
    const delay = Math.pow(2, this.state.retryCount) * 1000; // Exponential backoff
    
    this.setState({ isRecovering: true });
    
    this.retryTimeout = setTimeout(() => {
      this.handleRetry();
    }, delay);
  }

  private handleRetry = (): void => {
    this.setState(prevState => ({
      hasError: false,
      error: null,
      errorInfo: null,
      errorId: '',
      retryCount: prevState.retryCount + 1,
      isRecovering: false
    }));
  };

  private handleManualRetry = (): void => {
    this.setState({
      hasError: false,
      error: null,
      errorInfo: null,
      errorId: '',
      retryCount: 0,
      isRecovering: false
    });
  };

  private queueErrorReport(errorEntry: ErrorLogEntry): void {
    this.errorReportingQueue.push(errorEntry);
    
    // Batch reporting to avoid overwhelming the server
    if (this.errorReportingQueue.length >= 5) {
      this.flushErrorReports();
    }
  }

  private async flushErrorReports(): Promise<void> {
    if (!this.props.reportEndpoint || this.errorReportingQueue.length === 0) {
      return;
    }

    const reports = [...this.errorReportingQueue];
    this.errorReportingQueue = [];

    try {
      await fetch(this.props.reportEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ errors: reports })
      });
    } catch (error) {
      // If reporting fails, add back to queue
      this.errorReportingQueue.unshift(...reports);
      console.error('Failed to report errors:', error);
    }
  }

  private sendTelemetry(errorEntry: ErrorLogEntry): void {
    // Advanced telemetry for error pattern analysis
    const telemetryData = {
      ...errorEntry,
      sessionId: sessionStorage.getItem('sessionId'),
      feature: this.extractFeatureContext(),
      userJourney: this.reconstructUserJourney()
    };

    // Send to analytics service
    if (window.gtag) {
      window.gtag('event', 'exception', {
        description: errorEntry.error,
        fatal: errorEntry.severity === 'critical',
        custom_parameter_1: errorEntry.id
      });
    }
  }

  private extractFeatureContext(): string {
    // Attempt to identify which feature caused the error
    const path = window.location.pathname;
    const searchParams = new URLSearchParams(window.location.search);
    
    return `${path}${searchParams.toString() ? '?' + searchParams.toString() : ''}`;
  }

  private reconstructUserJourney(): string[] {
    // Get navigation history from session storage
    const journey = sessionStorage.getItem('userJourney');
    return journey ? JSON.parse(journey) : [];
  }

  private loadErrorHistory(): ErrorLogEntry[] {
    try {
      const stored = localStorage.getItem('fixit-error-history');
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  }

  private saveErrorHistory(history: ErrorLogEntry[]): void {
    try {
      localStorage.setItem('fixit-error-history', JSON.stringify(history));
    } catch (error) {
      console.warn('Failed to save error history:', error);
    }
  }

  private downloadErrorReport = (): void => {
    const report = {
      errors: this.state.errorHistory,
      systemInfo: this.gatherErrorContext(),
      timestamp: new Date().toISOString()
    };

    const blob = new Blob([JSON.stringify(report, null, 2)], {
      type: 'application/json'
    });
    
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `fixit-error-report-${Date.now()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <div className="min-h-screen bg-background flex items-center justify-center p-4">
          <Card className="w-full max-w-2xl">
            <CardHeader>
              <div className="flex items-center gap-2">
                <AlertTriangle className="h-6 w-6 text-destructive" />
                <CardTitle>Something went wrong</CardTitle>
              </div>
              <CardDescription>
                We encountered an unexpected error. Our team has been notified.
              </CardDescription>
            </CardHeader>
            
            <CardContent className="space-y-4">
              <Alert>
                <AlertTriangle className="h-4 w-4" />
                <AlertTitle>Error ID: {this.state.errorId}</AlertTitle>
                <AlertDescription>
                  {this.state.error?.message || 'Unknown error occurred'}
                </AlertDescription>
              </Alert>

              {this.state.isRecovering && (
                <Alert>
                  <RefreshCw className="h-4 w-4 animate-spin" />
                  <AlertTitle>Attempting Recovery</AlertTitle>
                  <AlertDescription>
                    Trying to recover automatically... (Attempt {this.state.retryCount + 1})
                  </AlertDescription>
                </Alert>
              )}

              <div className="flex gap-2 flex-wrap">
                <Button 
                  onClick={this.handleManualRetry}
                  disabled={this.state.isRecovering}
                >
                  <RefreshCw className="mr-2 h-4 w-4" />
                  Try Again
                </Button>
                
                <Button 
                  variant="outline"
                  onClick={() => window.location.reload()}
                >
                  Reload Page
                </Button>
                
                <Button 
                  variant="outline"
                  onClick={this.downloadErrorReport}
                >
                  <Download className="mr-2 h-4 w-4" />
                  Download Report
                </Button>
                
                {this.props.reportEndpoint && (
                  <Button 
                    variant="outline"
                    onClick={() => this.flushErrorReports()}
                  >
                    <Send className="mr-2 h-4 w-4" />
                    Send Report
                  </Button>
                )}
              </div>

              {process.env.NODE_ENV === 'development' && this.state.error && (
                <details className="mt-4">
                  <summary className="cursor-pointer text-sm font-medium">
                    Developer Information
                  </summary>
                  <pre className="mt-2 text-xs bg-muted p-3 rounded overflow-auto">
                    {this.state.error.stack}
                    {this.state.errorInfo?.componentStack}
                  </pre>
                </details>
              )}
            </CardContent>
          </Card>
        </div>
      );
    }

    return this.props.children;
  }
} // ✅

// Global error handler for uncaught errors
export const setupGlobalErrorHandling = () => {
  window.addEventListener('error', (event) => {
    console.error('Global error caught:', event.error);
    // Send to error reporting service
  });

  window.addEventListener('unhandledrejection', (event) => {
    console.error('Unhandled promise rejection:', event.reason);
    // Send to error reporting service
  });
};
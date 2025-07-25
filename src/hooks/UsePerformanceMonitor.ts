import { useEffect, useRef, useState } from 'react';

interface PerformanceMetrics {
  renderTime: number;
  memoryUsage: number;
  componentCount: number;
  apiLatency: number;
  errorRate: number;
  userInteractions: number;
}

interface PerformanceThresholds {
  renderTime: number;
  memoryUsage: number;
  apiLatency: number;
  errorRate: number;
}

export const usePerformanceMonitor = () => {
  const [metrics, setMetrics] = useState<PerformanceMetrics>({
    renderTime: 0,
    memoryUsage: 0,
    componentCount: 0,
    apiLatency: 0,
    errorRate: 0,
    userInteractions: 0
  });

  const performanceObserver = useRef<PerformanceObserver | null>(null);
  const thresholds: PerformanceThresholds = {
    renderTime: 100, // ms
    memoryUsage: 50, // MB
    apiLatency: 500, // ms
    errorRate: 0.01 // 1%
  };

  useEffect(() => {
    // TODO: optimization - Real-time performance tracking with Web APIs
    const startTime = performance.now();
    
    // Initialize Performance Observer for advanced metrics
    if ('PerformanceObserver' in window) {
      performanceObserver.current = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        
        entries.forEach((entry) => {
          if (entry.entryType === 'measure') {
            setMetrics(prev => ({
              ...prev,
              renderTime: entry.duration
            }));
          }
          
          if (entry.entryType === 'navigation') {
            const navEntry = entry as PerformanceNavigationTiming;
            setMetrics(prev => ({
              ...prev,
              apiLatency: navEntry.responseEnd - navEntry.requestStart
            }));
          }
        });
      });
      
      performanceObserver.current.observe({ 
        entryTypes: ['measure', 'navigation', 'resource'] 
      });
    }

    // Memory usage monitoring
    const updateMemoryUsage = () => {
      if ('memory' in performance) {
        const memInfo = (performance as any).memory;
        setMetrics(prev => ({
          ...prev,
          memoryUsage: memInfo.usedJSHeapSize / 1024 / 1024 // Convert to MB
        }));
      }
    };

    // User interaction tracking
    const trackInteraction = () => {
      setMetrics(prev => ({
        ...prev,
        userInteractions: prev.userInteractions + 1
      }));
    };

    // Event listeners for comprehensive monitoring
    ['click', 'scroll', 'keypress'].forEach(event => {
      document.addEventListener(event, trackInteraction);
    });

    const memoryInterval = setInterval(updateMemoryUsage, 1000);
    
    return () => {
      performanceObserver.current?.disconnect();
      clearInterval(memoryInterval);
      ['click', 'scroll', 'keypress'].forEach(event => {
        document.removeEventListener(event, trackInteraction);
      });
    };
  }, []);

  // Performance alerts system
  const checkThresholds = () => {
    const alerts: string[] = [];
    
    if (metrics.renderTime > thresholds.renderTime) {
      alerts.push(`High render time: ${metrics.renderTime.toFixed(2)}ms`);
    }
    
    if (metrics.memoryUsage > thresholds.memoryUsage) {
      alerts.push(`High memory usage: ${metrics.memoryUsage.toFixed(2)}MB`);
    }
    
    if (metrics.apiLatency > thresholds.apiLatency) {
      alerts.push(`High API latency: ${metrics.apiLatency.toFixed(2)}ms`);
    }
    
    return alerts;
  };

  // Advanced analytics export
  const exportMetrics = () => {
    const report = {
      timestamp: new Date().toISOString(),
      metrics,
      alerts: checkThresholds(),
      userAgent: navigator.userAgent,
      viewport: {
        width: window.innerWidth,
        height: window.innerHeight
      }
    };
    
    return report;
  };

  return {
    metrics,
    alerts: checkThresholds(),
    exportMetrics,
    isPerformant: checkThresholds().length === 0
  };
}; // ✅
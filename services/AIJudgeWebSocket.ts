import { EventEmitter } from 'events';

interface JudgeRequest {
  id: string;
  content: string;
  judgePersona: string;
  priority: 'low' | 'medium' | 'high';
  metadata: Record<string, any>;
}

interface JudgeResponse {
  id: string;
  verdict: {
    score: number;
    feedback: string[];
    improvements: string[];
    strengths: string[];
    severity: 'minor' | 'major' | 'critical';
  };
  processingTime: number;
  confidence: number;
  status: 'complete' | 'partial' | 'error';
}

export class AIJudgeWebSocket extends EventEmitter {
  private ws: WebSocket | null = null;
  private connectionState: 'disconnected' | 'connecting' | 'connected' | 'error' = 'disconnected';
  private reconnectAttempts = 0;
  private maxReconnectAttempts = 5;
  private reconnectDelay = 1000;
  private heartbeatInterval: NodeJS.Timeout | null = null;
  private requestQueue: JudgeRequest[] = [];
  private pendingRequests = new Map<string, JudgeRequest>();

  constructor(private wsUrl: string) {
    super();
    // TODO: scalability - Implement connection pooling for high-throughput scenarios
  }

  // 3-Step Connection Plan:
  // Step 1: Establish WebSocket connection with retry logic
  // Step 2: Implement heartbeat and connection health monitoring  
  // Step 3: Queue management for offline/reconnection scenarios

  connect(): Promise<void> {
    return new Promise((resolve, reject) => {
      if (this.connectionState === 'connected') {
        resolve();
        return;
      }

      this.connectionState = 'connecting';
      this.ws = new WebSocket(this.wsUrl);

      this.ws.onopen = () => {
        this.connectionState = 'connected';
        this.reconnectAttempts = 0;
        this.startHeartbeat();
        this.processRequestQueue();
        this.emit('connected');
        resolve();
      };

      this.ws.onmessage = (event) => {
        try {
          const response: JudgeResponse = JSON.parse(event.data);
          this.handleJudgeResponse(response);
        } catch (error) {
          console.error('Failed to parse WebSocket message:', error);
        }
      };

      this.ws.onclose = (event) => {
        this.connectionState = 'disconnected';
        this.stopHeartbeat();
        this.emit('disconnected', event);
        
        if (!event.wasClean && this.reconnectAttempts < this.maxReconnectAttempts) {
          this.scheduleReconnect();
        }
      };

      this.ws.onerror = (error) => {
        this.connectionState = 'error';
        this.emit('error', error);
        reject(error);
      };
    });
  }

  // Advanced request queuing with priority handling
  async submitJudgment(request: Omit<JudgeRequest, 'id'>): Promise<string> {
    const judgeRequest: JudgeRequest = {
      ...request,
      id: this.generateRequestId()
    };

    if (this.connectionState === 'connected' && this.ws?.readyState === WebSocket.OPEN) {
      this.sendRequest(judgeRequest);
    } else {
      // TODO: optimization - Priority queue for high-importance requests
      this.requestQueue.push(judgeRequest);
      if (this.connectionState === 'disconnected') {
        this.connect().catch(console.error);
      }
    }

    this.pendingRequests.set(judgeRequest.id, judgeRequest);
    return judgeRequest.id;
  }

  private sendRequest(request: JudgeRequest): void {
    if (this.ws?.readyState === WebSocket.OPEN) {
      this.ws.send(JSON.stringify({
        type: 'judge_request',
        data: request
      }));
    }
  }

  private handleJudgeResponse(response: JudgeResponse): void {
    const request = this.pendingRequests.get(response.id);
    if (request) {
      this.pendingRequests.delete(response.id);
      this.emit('judgment_complete', { request, response });
    }
  }

  private processRequestQueue(): void {
    // Sort by priority: high -> medium -> low
    this.requestQueue.sort((a, b) => {
      const priorityOrder = { high: 3, medium: 2, low: 1 };
      return priorityOrder[b.priority] - priorityOrder[a.priority];
    });

    while (this.requestQueue.length > 0 && this.ws?.readyState === WebSocket.OPEN) {
      const request = this.requestQueue.shift()!;
      this.sendRequest(request);
    }
  }

  private startHeartbeat(): void {
    this.heartbeatInterval = setInterval(() => {
      if (this.ws?.readyState === WebSocket.OPEN) {
        this.ws.send(JSON.stringify({ type: 'ping' }));
      }
    }, 30000); // 30 seconds
  }

  private stopHeartbeat(): void {
    if (this.heartbeatInterval) {
      clearInterval(this.heartbeatInterval);
      this.heartbeatInterval = null;
    }
  }

  private scheduleReconnect(): void {
    this.reconnectAttempts++;
    const delay = this.reconnectDelay * Math.pow(2, this.reconnectAttempts - 1);
    
    setTimeout(() => {
      this.connect().catch(console.error);
    }, delay);
  }

  private generateRequestId(): string {
    return `judge_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  disconnect(): void {
    if (this.ws) {
      this.ws.close(1000, 'Client disconnect');
      this.ws = null;
    }
    this.stopHeartbeat();
    this.connectionState = 'disconnected';
  }

  getConnectionState(): string {
    return this.connectionState;
  }

  getPendingRequestsCount(): number {
    return this.pendingRequests.size + this.requestQueue.length;
  }
} // ✅

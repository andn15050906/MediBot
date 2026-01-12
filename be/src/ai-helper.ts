import WebSocket from 'ws';

export class AIClient {
  private aiSocket: WebSocket;
  private onMessageCallback: (reportData: WebSocket.RawData) => void;

  constructor(private readonly agentUrl: string) {}

  setup() {
    return new Promise((resolve, reject) => {
      this.aiSocket = new WebSocket(this.agentUrl);
      this.aiSocket.on('open', () => {
        console.log(`[AI Connected] Ready`);
        resolve(this.aiSocket);
      });

      this.aiSocket.on('message', async (reportData) => {
        this.onMessageCallback(reportData);
      });
    });
  }

  setOnMessageCallback(callback: (reportData: WebSocket.RawData) => void) {
    this.onMessageCallback = callback;
  }

  send(data: string) {
    this.aiSocket.send(data);
  }
}

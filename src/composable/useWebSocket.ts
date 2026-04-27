// composables/useFileStatusWS.ts
type MessageHandler = (data: any) => void;

class FileStatusWS {
  private ws: WebSocket | null = null;
  private url = "wss://meta-backstage-api.retailing-data.net/ws/file-status";

  private isConnecting = false;
  private reconnectTimer: number | null = null;

  // topic -> handlers
  private topicListeners = new Map<string, Set<MessageHandler>>();

  // 已訂閱 topic（for reconnect）
  private subscribedTopics = new Set<string>();

  connect() {
    if (this.ws || this.isConnecting) return;

    this.isConnecting = true;

    this.ws = new WebSocket(this.url);

    this.ws.onopen = () => {
      console.log("[WS open]");
      this.isConnecting = false;

      // 🔥 reconnect 後自動重新訂閱
      this.subscribedTopics.forEach((topicId) => {
        this._sendSubscribe(topicId);
      });
    };

    this.ws.onmessage = (event) => {
      const data = JSON.parse(event.data);

      const topicId = data.topic_id;

      if (!topicId) return;

      const handlers = this.topicListeners.get(topicId);
      handlers?.forEach((cb) => cb(data));
    };

    this.ws.onclose = (event) => {
      console.log("[WS close]", event.code, event.reason);
      this.ws = null;
      this.isConnecting = false;
      this.reconnect();
    };

    this.ws.onerror = (err) => {
      console.log("[WS error]", err);
      this.ws?.close();
    };
  }

  private reconnect() {
    if (this.reconnectTimer) return;

    this.reconnectTimer = window.setTimeout(() => {
      this.reconnectTimer = null;
      this.connect();
    }, 3000);
  }

  private _sendSubscribe(topicId: string) {
    this.ws?.send(
      JSON.stringify({
        type: "subscribe",
        topic_id: topicId,
      }),
    );
  }

  subscribe(topicId: string, handler: MessageHandler) {
    this.connect();

    // 註冊 listener
    if (!this.topicListeners.has(topicId)) {
      this.topicListeners.set(topicId, new Set());
    }
    this.topicListeners.get(topicId)!.add(handler);

    // 記錄 topic（for reconnect）
    this.subscribedTopics.add(topicId);

    // 如果已經連線 → 立即送 subscribe
    if (this.ws?.readyState === WebSocket.OPEN) {
      this._sendSubscribe(topicId);
    }
  }

  unsubscribe(topicId: string, handler: MessageHandler) {
    const set = this.topicListeners.get(topicId);
    set?.delete(handler);

    if (set && set.size === 0) {
      this.topicListeners.delete(topicId);
      this.subscribedTopics.delete(topicId);

      // ⚠️ 如果後端有 unsubscribe API 可以補
      // this.ws?.send({ type: "unsubscribe", topic_id: topicId })
    }
  }
}

// ⭐ singleton
const fileStatusWS = new FileStatusWS();

export const useWebSocket = () => fileStatusWS;

// 取代真實 WebSocket 的 pub/sub bus，供 mock/server.ts 推播檔案狀態更新，
// composable/useWebSocket.ts 訂閱使用。

type Handler = (data: unknown) => void;

class MockSocketBus {
  private listeners = new Map<string, Set<Handler>>();

  emit(topicId: string, data: unknown) {
    this.listeners.get(topicId)?.forEach((handler) => handler(data));
  }

  on(topicId: string, handler: Handler) {
    if (!this.listeners.has(topicId)) {
      this.listeners.set(topicId, new Set());
    }
    this.listeners.get(topicId)!.add(handler);
  }

  off(topicId: string, handler: Handler) {
    this.listeners.get(topicId)?.delete(handler);
  }
}

export const mockSocketBus = new MockSocketBus();

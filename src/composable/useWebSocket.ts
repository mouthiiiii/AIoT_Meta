// 取代真實後端的檔案狀態 WebSocket：改由 mock/socket.ts 的 pub/sub bus 推播，
// 介面（subscribe/unsubscribe）保持不變，呼叫端（Manage.vue）不需更動。
import { mockSocketBus } from "../mock/socket";

type MessageHandler = (data: any) => void;

class FileStatusWS {
  subscribe(topicId: string, handler: MessageHandler) {
    mockSocketBus.on(topicId, handler);
  }

  unsubscribe(topicId: string, handler: MessageHandler) {
    mockSocketBus.off(topicId, handler);
  }
}

// ⭐ singleton
const fileStatusWS = new FileStatusWS();

export const useWebSocket = () => fileStatusWS;

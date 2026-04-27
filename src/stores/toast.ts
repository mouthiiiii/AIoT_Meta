import { defineStore } from "pinia";
import type { ToastItem } from "../types/toast";

export const useToastStore = defineStore("toast", {
  state: (): {
    items: ToastItem[];
    _timer: ReturnType<typeof setInterval> | null;
  } => ({
    items: [],
    _timer: null,
  }),
  actions: {
    add(items: ToastItem) {
      this.items.push(items);
      this.startTimer(); // 確保 timer 有啟動
    },
    remove(note: string) {
      this.items.forEach((e) => {
        if (e.note === note) {
          e.life = 1;
        }
      });
    },
    close(index: number) {
      this.items[index]!.life = 1;
    },
    startTimer() {
      if (this._timer) return; // 避免重複開 interval

      this._timer = setInterval(() => {
        this.items.forEach((item) => {
          item.life--;
        });
        this.items = this.items.filter((item) => item.life >= 0);

        // 沒有 toast 就關掉 timer
        if (this.items.length === 0) {
          this.stopTimer();
        }
      }, 1000);
    },
    stopTimer() {
      if (this._timer) {
        clearInterval(this._timer);
        this._timer = null;
      }
    },
  },
});

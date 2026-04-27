import { defineStore } from "pinia";

export const useSidebarStore = defineStore("sidebar", {
  state: (): {
    open: boolean;
  } => ({
    open: true,
  }),
  actions: {
    toggleOpen() {
      this.open = !this.open;
      setTimeout(() => {
        window.dispatchEvent(new Event("auto-textarea-resize"));
      }, 300);
    },
  },
});

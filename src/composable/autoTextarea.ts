// directives/autoTextarea.ts
export const autoTextarea = {
  mounted(el: HTMLTextAreaElement) {
    const resize = () => {
      el.style.height = "auto";
      el.style.height = el.scrollHeight + "px";
    };

    el.style.overflow = "hidden";
    el.style.resize = "none";

    const handler = () => resize();

    el.addEventListener("input", resize);
    window.addEventListener("auto-textarea-resize", handler);

    // 存起來方便 unmount 移除
    (el as any).__resizeHandler__ = handler;

    resize(); // 初始化
  },

  updated(el: HTMLTextAreaElement) {
    el.style.height = "fit-content";
    el.style.height = el.scrollHeight + "px";
  },

  unmounted(el: HTMLTextAreaElement) {
    window.removeEventListener(
      "auto-textarea-resize",
      (el as any).__resizeHandler__,
    );
  },
};

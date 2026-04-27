export type ToastType = "normal" | "success" | "warning" | "error" | "loading";

export interface ToastItem {
  type: ToastType;
  message: string;
  life: number;
  note?: string;
}

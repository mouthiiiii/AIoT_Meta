export type manageStatus =
  | "等待解析"
  | "正在解析"
  | "可生成"
  | "等待生成"
  | "正在生成"
  | "已生成"
  | "失敗";

export interface manageFile {
  created_at: string;
  filename: string;
  page_count: number;
  status: manageStatus;
  task_id: string;
  title: string;
}

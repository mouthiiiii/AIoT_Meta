import type { manageFile } from "../../types/manage";

// 對應 GET /topics/{topic_id}/files、POST /batch/upload、
// DELETE /tasks/{task_id}、POST /topics/{topic_id}/analyze -> res.data.files
export const mockManageFiles: Record<string, manageFile[]> = {
  "topic-001": [
    {
      created_at: "2026-09-05T01:20:00Z",
      filename: "fall-detection-rct-2024.pdf",
      page_count: 12,
      status: "已生成",
      task_id: "task-001",
      title: "AIoT-based Fall Detection in Long-term Care: A RCT",
    },
    {
      created_at: "2026-09-06T02:05:00Z",
      filename: "wearable-sensor-elderly-2023.pdf",
      page_count: 9,
      status: "已生成",
      task_id: "task-002",
      title: "Wearable Sensor Fall Alerting for Elderly Residents",
    },
    {
      created_at: "2026-09-10T08:40:00Z",
      filename: "smart-floor-sensor-2022.pdf",
      page_count: 15,
      status: "正在生成",
      task_id: "task-003",
      title: "Smart Floor Sensor System for Fall Prevention",
    },
  ],
  "topic-002": [
    {
      created_at: "2026-10-18T07:00:00Z",
      filename: "wearable-sleep-quality-2024.pdf",
      page_count: 10,
      status: "可生成",
      task_id: "task-004",
      title: "Wearable Devices and Sleep Quality: A Systematic Review",
    },
    {
      created_at: "2026-10-19T03:30:00Z",
      filename: "sleep-tracker-intervention-2023.pdf",
      page_count: 0,
      status: "正在解析",
      task_id: "task-005",
      title: "",
    },
  ],
};

import { defineStore } from "pinia";
import { getTopicsFiles } from "../api/manage.api";
import { deleteTasks } from "../api/tasks.api";
import { postTopicsAnalyze } from "../api/topics.api";
import { postBatchUpload } from "../api/batch.api";
import type { manageFile } from "../types/manage";

export const useManageStore = defineStore("manage", {
  state: (): {
    file: manageFile[];
    updateAt: string;
  } => ({
    file: [],
    updateAt: "",
  }),
  actions: {
    reset() {
      this.file = [];
      this.updateAt = "";
    },
    setUpdateAt(time: string) {
      this.updateAt = time;
    },
    updateFileStatus(newFileList: any) {
      if (!Array.isArray(newFileList)) {
        console.warn("updateFileStatus expect array", newFileList);
        return;
      }
      this.file = [];
      for (let i = 0; i < newFileList.length; i++) {
        const arr = {
          created_at: newFileList[i].created_at,
          filename: newFileList[i].filename,
          page_count: newFileList[i].page_count,
          status: newFileList[i].status,
          task_id: newFileList[i].task_id,
          title: newFileList[i].title ?? "",
        };
        this.file.push(arr);
      }
      console.log("updated file list:", this.file);
    },
    async apiPostBatchUpload(
      formData: FormData,
      sucCallBack?: () => void,
      errCallBack?: () => void,
    ) {
      try {
        const res = await postBatchUpload(formData);
        this.file = res.data.files;
        if (sucCallBack) sucCallBack();
      } catch (error) {
        if (errCallBack) errCallBack();
        console.error(error);
      }
    },
    async apiGetTopicsFiles(topic_id: string) {
      try {
        const res = await getTopicsFiles(topic_id);
        console.log(res.data);
        this.file = res.data.files;
      } catch (error) {
        console.error(error);
      }
    },
    async apiDeleteTasks(
      task_id: string,
      sucCallBack?: () => void,
      errCallBack?: () => void,
    ) {
      try {
        const res = await deleteTasks(task_id);
        this.file = res.data.files;
        if (sucCallBack) sucCallBack();
      } catch (error) {
        if (errCallBack) errCallBack();
        console.error(error);
      }
    },

    async apiPostTopicsAnalyze(
      topic_id: string,
      sucCallBack?: () => void,
      errCallBack?: () => void,
    ) {
      try {
        const res = await postTopicsAnalyze(topic_id);
        this.file = res.data.files;
        if (sucCallBack) sucCallBack();
      } catch (error) {
        if (errCallBack) errCallBack();
        console.error(error);
      }
    },
  },
});

import axios from "axios";
import { defineStore } from "pinia";
import {
  deleteTopicsInterventions,
  deleteTopicsOutcomes,
  getDefaultInterventions,
  getTopics,
  postTopics,
  deleteTopics,
  getTopicsDetail,
  getTopicsExport,
  patchTopicsInterventions,
  patchTopicsOutcomes,
  postTopicsInterventions,
  postTopicsOutcomes,
  postTopicsRegenerateAll,
} from "../api/topics.api";
import type { TopicItem, Tag, RegenerateType } from "../types/topic";

export const useTopicStore = defineStore("topic", {
  state: (): {
    active: TopicItem;
    target?: number;
    list: TopicItem[];
    interventions: Tag[];
    defaultInterventions: Tag[];
    outcomes: Tag[];
  } => ({
    active: {
      topic_id: "",
      name: "",
      created_at: "",
    },
    target: undefined,
    list: [],
    interventions: [],
    defaultInterventions: [],
    outcomes: [],
  }),
  actions: {
    setActive(item: TopicItem) {
      this.active = item;
      localStorage.setItem("activeTopic", JSON.stringify(item));
    },
    setTarget(index: number) {
      this.target = index;
      localStorage.setItem("activeTarget", JSON.stringify(index));
    },
    reset() {
      this.active = {
        topic_id: "",
        name: "",
        created_at: "",
      };
      this.target = undefined;
    },
    async apiGetTopics() {
      try {
        const res = await getTopics();
        console.log(res.data.data);
        this.list = res.data.data;
      } catch (error) {
        console.error(error);
      }
    },
    async apiPostTopics(
      name: string,
      sucCallBack?: (name: string) => void,
      errCallBack?: () => void,
    ) {
      try {
        const res = await postTopics(name);
        this.list = res.data.data;
        console.log(name);
        if (sucCallBack) sucCallBack(name);
      } catch (error) {
        if (errCallBack) errCallBack();
        console.error(error);
      }
    },
    async apiDeleteTopics(
      topic_id: string,
      sucCallBack?: () => void,
      errCallBack?: () => void,
    ) {
      try {
        const res = await deleteTopics(topic_id);
        this.list = res.data.data;
        if (sucCallBack) sucCallBack();
      } catch (error) {
        if (errCallBack) errCallBack();
        console.error(error);
      }
    },
    async apiGetTopicsDetail() {
      try {
        const res = await getTopicsDetail(this.active.topic_id);
        console.log(res.data);
        this.interventions = res.data.interventions;
        this.outcomes = res.data.outcomes;
      } catch (error) {
        console.error(error);
      }
    },
    async apiGetTopicsExport() {
      try {
        const res = await getTopicsExport(this.active.topic_id);
        const blob = new Blob([res.data]);
        const url = URL.createObjectURL(blob);

        const a = document.createElement("a");
        a.href = url;
        a.download = `${this.active.name}.xlsx`;
        a.click();

        URL.revokeObjectURL(url);
      } catch (error) {
        console.error(error);
      }
    },
    async apiGetDefaultIntervention() {
      try {
        const res = await getDefaultInterventions(this.active.topic_id);
        console.log(res.data);
        this.defaultInterventions = res.data;
      } catch (error) {
        console.error(error);
      }
    },
    async apiPostTopicsRegenerateAll(regenerate_type: RegenerateType) {
      try {
        const res = await postTopicsRegenerateAll(
          this.active.topic_id,
          regenerate_type,
        );
        console.log(res.data);
      } catch (error) {
        console.error(error);
      }
    },
    async apiPostTopicsInterventions(
      title: string,
      description: string,
      sucCallBack?: (title: string) => void,
      errCallBack?: (message: string) => void,
    ) {
      try {
        const res = await postTopicsInterventions(
          this.active.topic_id,
          title,
          description,
        );
        this.interventions = res.data.all_interventions;

        if (sucCallBack) sucCallBack(title);
      } catch (error) {
        if (axios.isAxiosError(error)) {
          if (errCallBack) {
            errCallBack(error.response?.data.detail);
          }
        } else {
          console.error(error);
        }
      }
    },
    async apiPatchTopicsInterventions(
      title: string,
      description: string,
      sucCallBack?: (title: string) => void,
      errCallBack?: () => void,
    ) {
      try {
        const res = await patchTopicsInterventions(
          this.active.topic_id,
          title,
          description,
        );
        this.interventions = res.data.all_interventions;
        if (sucCallBack) sucCallBack(title);
      } catch (error) {
        if (errCallBack) errCallBack();
        console.error(error);
      }
    },
    async apiDeleteTopicsInterventions(
      title: string,
      sucCallBack?: (title: string) => void,
      errCallBack?: () => void,
    ) {
      try {
        const res = await deleteTopicsInterventions(
          this.active.topic_id,
          title,
        );
        this.interventions = res.data.all_interventions;
        if (sucCallBack) sucCallBack(title);
      } catch (error) {
        if (errCallBack) errCallBack();
        console.error(error);
      }
    },
    async apiPostTopicsOutcomes(
      title: string,
      description: string,
      exp: string,
      ctrl: string,
      sucCallBack?: (title: string) => void,
      errCallBack?: (message: string) => void,
    ) {
      try {
        const res = await postTopicsOutcomes(
          this.active.topic_id,
          title,
          description,
          exp,
          ctrl,
        );
        this.outcomes = res.data.all_outcomes;
        if (sucCallBack) sucCallBack(title);
      } catch (error) {
        if (axios.isAxiosError(error)) {
          if (errCallBack) errCallBack(error.response?.data.detail);
        } else {
          console.error(error);
        }
      }
    },
    async apiPatchTopicsOutcomes(
      title: string,
      description: string,
      exp: string,
      ctrl: string,
      sucCallBack?: (title: string) => void,
      errCallBack?: () => void,
    ) {
      try {
        const res = await patchTopicsOutcomes(
          this.active.topic_id,
          title,
          description,
          exp,
          ctrl,
        );
        this.outcomes = res.data.all_outcomes;
        if (sucCallBack) sucCallBack(title);
      } catch (error) {
        if (errCallBack) errCallBack();
        console.error(error);
      }
    },
    async apiDeleteTopicsOutcomes(
      title: string,
      sucCallBack?: (title: string, res?: any) => void,
      errCallBack?: () => void,
      include_table2_result?: boolean,
    ) {
      try {
        const res = await deleteTopicsOutcomes(
          this.active.topic_id,
          title,
          include_table2_result ?? false,
        );
        this.outcomes = res.data.all_outcomes;
        if (sucCallBack) sucCallBack(title, res.data.table2_result);
      } catch (error) {
        if (errCallBack) errCallBack();
        console.error(error);
      }
    },
  },
});

import { defineStore } from "pinia";
import { getTopicsResultsTable1 } from "../api/topics.api";
import { postSaveTable1 } from "../api/tasks.api";
import type { Table, TableResponse } from "../types/topic";

export const useResultStore = defineStore("result", {
  state: (): {
    data: {
      authorYearCountry: string[];
      basic_info: Table;
      intervention_descriptions: Table;
    };
    isChange: boolean;
  } => ({
    data: {
      authorYearCountry: [],
      basic_info: {
        head: [],
        body: [],
      },
      intervention_descriptions: {
        head: [],
        body: [],
      },
    },
    isChange: false,
  }),
  actions: {
    setData(
      target: "basic_info" | "intervention_descriptions",
      index: number,
      key: string,
      value: string,
    ) {
      this.data[target].body[index]![key] = value;
      this.setIsChange(true);
    },
    setIsChange(status: boolean) {
      this.isChange = status;
    },
    setAuthorYearCountry(index: number, value: string) {
      this.data.authorYearCountry[index] = value;
    },
    updateData(res: {
      topic_id: string;
      total: number;
      data: TableResponse[];
    }) {
      const list: TableResponse[] = res.data ?? [];

      if (!list.length) {
        this.data = {
          authorYearCountry: [],
          basic_info: { head: [], body: [] },
          intervention_descriptions: { head: [], body: [] },
        };
        return;
      }

      const [firstItem] = list;
      if (!firstItem) return;

      this.data = {
        authorYearCountry: list.map((item) => item["Author (year), country"]),
        basic_info: {
          head: Object.keys(firstItem.basic_information),
          body: list.map((item) => item.basic_information),
        },
        intervention_descriptions: {
          head: Object.keys(firstItem.intervention_descriptions),
          body: list.map((item) => item.intervention_descriptions),
        },
      };
      this.setIsChange(false);
    },
    async apiGetTopicsResultsTable1(topic_id: string) {
      try {
        const res = await getTopicsResultsTable1(topic_id);
        this.updateData(res.data);
      } catch (error) {
        console.error(error);
      }
    },
    async save(
      topic_id: string,
      sucCallback?: () => void,
      errCallback?: () => void,
    ) {
      const data = this.data.authorYearCountry.map((e, i) => {
        return {
          "Author (year), country": e,
          basic_information: this.data.basic_info.body[i] ?? {},
          intervention_descriptions:
            this.data.intervention_descriptions.body[i] ?? {},
        };
      });
      try {
        const res = await postSaveTable1(topic_id, { data });
        this.updateData(res.data);
        if (sucCallback) sucCallback();
      } catch (error) {
        if (errCallback) errCallback();
        console.error(error);
      }
    },
  },
});

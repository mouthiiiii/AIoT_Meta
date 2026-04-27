import { defineStore } from "pinia";
import { getTopicsResultsTable2 } from "../api/topics.api";
import { postSaveTable2 } from "../api/tasks.api";
import type { Table, TableResponse2, Outcome } from "../types/topic";

export const useResult2Store = defineStore("result2", {
  state: (): {
    data: {
      table: Table;
      outcome_abstract: Table;
      outcomes: Outcome[];
    };
    isChange: boolean;
  } => ({
    data: {
      table: {
        head: [],
        body: [],
      },
      outcome_abstract: {
        head: [],
        body: [],
      },
      outcomes: [],
    },
    isChange: false,
  }),
  actions: {
    setTableData(index: number, key: string, value: string) {
      this.data.table.body[index]![key] = value;
      this.setIsChange(true);
    },
    setOutcomeAbstractData(index: number, key: string, value: string) {
      this.data.outcome_abstract.body[index]![key] = value;
      this.setIsChange(true);
    },
    setIsChange(status: boolean) {
      this.isChange = status;
    },
    setOutcomesData(
      params: {
        val: string;
        target: "exp" | "control";
        key: "mean" | "sd_se" | "total";
        index: number;
      },
      i: number,
    ) {
      this.setIsChange(true);
      const outcome = this.data.outcomes[i];
      const row = outcome?.[params.target]?.[params.index];

      if (!row) return;

      row[params.key] = params.val;
    },
    updateData(res: any) {
      const list: TableResponse2[] = res.data ?? [];

      if (!list.length) {
        this.data = {
          table: {
            head: [],
            body: [],
          },
          outcome_abstract: {
            head: [],
            body: [],
          },
          outcomes: [],
        };
      }

      const [firstItem] = list;
      if (!firstItem) return;

      this.data = {
        table: {
          head: Object.keys(firstItem.table2),
          body: list.map((item) => {
            return {
              ...item.table2,
            };
          }),
        },
        outcome_abstract: {
          head: Object.keys(firstItem.outcome_abstract),
          body: list.map((item) => {
            return {
              ...item.outcome_abstract,
            };
          }),
        },

        outcomes: firstItem.outcomes.map((e, i) => {
          return {
            outcome_name: e.outcome_name,
            exp_name: e.exp_name,
            ctrl_name: e.ctrl_name,
            exp: list.map((item) => {
              return item.outcomes[i]!.exp;
            }),
            control: list.map((item) => {
              return item.outcomes[i]!.control;
            }),
          };
        }),
      };
      this.setIsChange(false);
    },
    async apiGetTopicsResultsTable2(topic_id: string) {
      try {
        const res = await getTopicsResultsTable2(topic_id);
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
      console.log(this.data);
      const data = this.data.table.body.map((e, i) => {
        return {
          table2: e ?? {},
          outcomes: this.data.outcomes.map((outcome) => {
            return {
              outcome_name: outcome.outcome_name,
              exp_name: outcome.exp_name,
              ctrl_name: outcome.ctrl_name,
              exp: outcome.exp[i] ?? { mean: "", sd_se: "", total: "" },
              control: outcome.control[i] ?? { mean: "", sd_se: "", total: "" },
            };
          }),
        };
      });
      console.log(data);

      try {
        const res = await postSaveTable2(topic_id, { data });
        this.updateData(res.data);
        if (sucCallback) sucCallback();
      } catch (error) {
        if (errCallback) errCallback();
        console.error(error);
      }
    },
  },
});

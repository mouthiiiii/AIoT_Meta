import { defineStore } from "pinia";
import { getTopicsResultsTable3 } from "../api/topics.api";
import type {
  PicoData,
  Judgment,
  RobAnswer,
  Studies,
  Table3Data,
} from "../types/topic";
import { postSaveTable3 } from "../api/tasks.api";

export const useResult3Store = defineStore("result3", {
  state: (): {
    data: Table3Data;
    traffic_light_data: {
      columns: string[];
      studies: Studies[];
      column_labels: Record<string, string>;
    };
    isChange: boolean;
  } => ({
    data: {
      task_id: "",
      author: "",
      year: "",
      created_at: "",
      filename: "",
      pico_data: {
        interventions: "",
        methods: "",
        notes: "",
        outcomes: "",
        participants: "",
        title: "",
      },
      rob_data: {
        domains: [],
        overall_risk_of_bias: {
          direction_of_bias_optional: "",
          direction_reasoning: "",
          overall_judgement: "",
          overall_rational_summary: "",
          comments: "",
          notes: "",
          optional: {
            comments: "",
            direction_reasoning: "",
            notes: "",
            possible_answers: [],
            predicted_direction: "",
          },
        },
      },
    },
    traffic_light_data: {
      columns: [],
      studies: [],
      column_labels: {},
    },
    isChange: false,
  }),
  actions: {
    setIsChange(status: boolean) {
      this.isChange = status;
    },
    setPicoChange(e: string, keys: PicoData) {
      this.data.pico_data[keys] = e;
      this.setIsChange(true);
    },
    setResponse(e: RobAnswer, i: number, index: number) {
      const domain = this.data.rob_data.domains[index];
      const question = domain?.signaling_questions[i];
      if (question) {
        question.response = e;
      }
      this.setIsChange(true);
    },
    setQuesComments(e: string, i: number, index: number) {
      const domain = this.data.rob_data.domains[index];
      const question = domain?.signaling_questions[i];
      if (question) {
        question.comments = e;
      }
      this.setIsChange(true);
    },
    setQuesNotes(e: string, i: number, index: number) {
      const domain = this.data.rob_data.domains[index];
      const question = domain?.signaling_questions[i];
      if (question) {
        question.notes = e;
      }
    },
    setJudgement(e: Judgment, index: number) {
      const domain = this.data.rob_data.domains[index];
      if (domain) {
        domain.risk_judgment = e;
      }
      this.setIsChange(true);
    },
    setJudgementComments(e: string, index: number) {
      const domain = this.data.rob_data.domains[index];
      if (domain) {
        domain.comments = e;
      }
      this.setIsChange(true);
    },
    setJudgementNotes(e: string, index: number) {
      const domain = this.data.rob_data.domains[index];
      if (domain) {
        domain.notes = e;
      }
    },
    setPredicted(e: string, index: number) {
      const domain = this.data.rob_data.domains[index];
      if (domain) {
        domain.optional.predicted_direction = e;
      }
      this.setIsChange(true);
    },
    setPredictedComments(e: string, index: number) {
      const domain = this.data.rob_data.domains[index];
      if (domain) {
        domain.optional.comments = e;
      }
      this.setIsChange(true);
    },
    setPredictedNotes(e: string, index: number) {
      const domain = this.data.rob_data.domains[index];
      if (domain) {
        domain.optional.notes = e;
      }
      this.setIsChange(true);
    },
    setOverallJudgementRes(e: Judgment) {
      this.data.rob_data.overall_risk_of_bias.overall_judgement = e;
      this.setIsChange(true);
    },
    setOverallJudgementComments(e: string) {
      this.data.rob_data.overall_risk_of_bias.comments = e;
      this.setIsChange(true);
    },
    setOverallJudgementNotes(e: string) {
      this.data.rob_data.overall_risk_of_bias.notes = e;
      this.setIsChange(true);
    },
    setOverallOptionRes(e: string) {
      this.data.rob_data.overall_risk_of_bias.optional.predicted_direction = e;
      this.setIsChange(true);
    },
    setOverallOptionalComments(e: string) {
      this.data.rob_data.overall_risk_of_bias.optional.comments = e;
      this.setIsChange(true);
    },
    setOverallOptionalNotes(e: string) {
      this.data.rob_data.overall_risk_of_bias.optional.notes = e;
      this.setIsChange(true);
    },
    async apiGetTopicResultsTable3(topic_id: string, task_id?: string) {
      try {
        const res = await getTopicsResultsTable3(topic_id, task_id);
        if (task_id) {
          this.data = res.data;
        } else {
          this.traffic_light_data = res.data.traffic_light_data;
        }
        this.setIsChange(false);
      } catch (error) {
        console.error(error);
      }
    },
    async save(sucCallback?: () => void, errCallback?: () => void) {
      try {
        const res = await postSaveTable3(this.data.task_id, {
          data: this.data,
        });
        this.data = res.data;
        this.setIsChange(false);
        if (sucCallback) sucCallback();
      } catch (error) {
        if (errCallback) errCallback();
        console.error(error);
      }
    },
  },
});

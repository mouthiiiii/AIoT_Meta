import { defineStore } from "pinia";
import type { Describe } from "../types/topic";

export const useDialogStore = defineStore("dialog", {
  state: (): {
    status: Record<string, boolean>;
    describe: Describe;
    confirmCallback?: () => void;
  } => ({
    status: {
      deleteConfirm: false,
      uploadFile: false,
      newTopic: false,
      newIntervention: false,
      newOutcome: false,
      regenerate: false,
      domainFlow: false,
      logout: false,
    },
    describe: {
      title: "",
      detail: "",
      target: "",
      value: {},
    },
  }),
  actions: {
    setDescribeValue(val: Record<string, any>) {
      this.describe.value = val;
    },
    openModal(
      name: string,
      describe?: {
        title: string;
        detail: string;
        target: string;
        value?: Record<string, any>;
      },
      callback?: () => void,
    ) {
      this.status[name] = true;
      if (describe) {
        this.describe = describe;
      }
      this.confirmCallback = callback;
    },
    closeModal(name: string) {
      this.status[name] = false;
      this.describe = { title: "", detail: "", target: "" };
      this.confirmCallback = () => {};
    },
  },
});

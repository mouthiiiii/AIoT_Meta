<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch } from "vue";
import { Icon } from "@iconify/vue";
import { useRouter } from "vue-router";
import { useDialogStore } from "../stores/dialog";
import { useTopicStore } from "../stores/topic";
import { useManageStore } from "../stores/manage";
import { useToastStore } from "../stores/toast";
import TableFileList from "../components/TableFileList.vue";
import BtnReguard from "../components/BtnReguard.vue";
import { formatDate } from "../composable/date";
import { useWebSocket } from "../composable/useWebSocket";
import type { RegenerateType, Tag } from "../types/topic";
import type { manageFile } from "../types/manage";
import imgStart from "../assets/animation-material/start-white.svg";
import imgStartHol from "../assets/animation-material/start-hollow-white.svg";

const dialogStore = useDialogStore();
const topicStore = useTopicStore();
const manageStore = useManageStore();
const toastStore = useToastStore();
const router = useRouter();
const ws = useWebSocket();

const interventionGenerating = ref<boolean>(false);
const outcomesGenerating = ref<boolean>(false);
const analyzeLoading = ref<boolean>(false);

const handler = (data: any) => {
  console.log("ws:", data, data.files);
  manageStore.setUpdateAt(data.updated_at);
  manageStore.updateFileStatus(data.files);
};

const handleRemoveTopic = () => {
  dialogStore.openModal(
    "deleteConfirm",
    {
      title: "確定要刪除此Topic嗎?",
      detail: "刪除此Topic也會刪除Topic內的所有檔案與生成結果",
      target: topicStore.active.name,
    },
    () => {
      topicStore.apiDeleteTopics(
        topicStore.active.topic_id,
        () => {
          toastStore.add({
            type: "success",
            message: `已成功刪除 Topic：${topicStore.active.name}`,
            life: 10,
          });
          dialogStore.closeModal("deleteConfirm");
          router.push("/");
        },
        () => {
          toastStore.add({
            type: "error",
            message: `刪除失敗，請重新嘗試`,
            life: 10,
          });
          dialogStore.closeModal("deleteConfirm");
        },
      );
    },
  );
};

const handleRemoveFile = (elements: manageFile) => {
  dialogStore.openModal(
    "deleteConfirm",
    {
      title: "確定要刪除此檔案嗎？",
      detail: "刪除此檔案也會刪除其生成結果",
      target: elements.filename,
    },
    () => {
      manageStore.apiDeleteTasks(
        elements.task_id,
        () => {
          toastStore.add({
            type: "success",
            message: `已成功刪除檔案：${elements.filename}`,
            life: 10,
          });
          dialogStore.closeModal("deleteConfirm");
        },
        () => {
          toastStore.add({
            type: "error",
            message: `刪除失敗，請重新嘗試`,
            life: 10,
          });
          dialogStore.closeModal("deleteConfirm");
        },
      );
    },
  );
};

const handleNewIntervention = () => {
  dialogStore.openModal(
    "newIntervention",
    {
      title: "新增 Intervention Description",
      detail: "",
      target: "",
    },
    () => {
      topicStore
        .apiPostTopicsInterventions(
          dialogStore.describe.value?.title,
          dialogStore.describe.value?.description,
          (e: string) => {
            toastStore.add({
              type: "success",
              message: `已成功新增 Intervention：${e}`,
              life: 10,
            });
            dialogStore.closeModal("newIntervention");
          },
          (err) => {
            toastStore.add({
              type: "error",
              message:
                err === "title duplicate"
                  ? "介入措施名稱已存在"
                  : "上傳異常，請重新嘗試",
              life: 10,
            });
            dialogStore.closeModal("newIntervention");
          },
        )
        .then();
    },
  );
};

const handleEditIntervention = (element: Tag) => {
  dialogStore.openModal(
    "newIntervention",
    {
      title: "編輯 Intervention Description",
      detail: "",
      target: "",
      value: element,
    },
    () => {
      topicStore.apiPatchTopicsInterventions(
        dialogStore.describe.value?.title,
        dialogStore.describe.value?.description,
        (e: string) => {
          toastStore.add({
            type: "success",
            message: `已成功編輯 Intervention：${e}`,
            life: 10,
          });
          dialogStore.closeModal("newIntervention");
        },
        () => {
          toastStore.add({
            type: "success",
            message: `上傳異常，請重新嘗試`,
            life: 10,
          });
          dialogStore.closeModal("newIntervention");
        },
      );
    },
  );
};

const handleRemoveIntervention = (tag: Tag) => {
  dialogStore.openModal(
    "deleteConfirm",
    {
      title: "確定要刪除此Intervention嗎？",
      detail: "刪除此Intervention也會刪除所有檔案的此項目生成結果",
      target: tag.title,
    },
    () => {
      topicStore.apiDeleteTopicsInterventions(
        tag.title,
        (e: string) => {
          toastStore.add({
            type: "success",
            message: `已成功刪除 Intervention：${e}`,
            life: 10,
          });
          dialogStore.closeModal("deleteConfirm");
        },
        () => {
          toastStore.add({
            type: "error",
            message: `上傳異常，請重新嘗試`,
            life: 10,
          });
          dialogStore.closeModal("deleteConfirm");
        },
      );
    },
  );
};

const handleNewOutcome = () => {
  dialogStore.openModal(
    "newOutcome",
    {
      title: "新增 Outcome",
      detail: "",
      target: "",
    },
    () => {
      topicStore.apiPostTopicsOutcomes(
        dialogStore.describe.value?.title,
        dialogStore.describe.value?.description,
        dialogStore.describe.value?.exp,
        dialogStore.describe.value?.ctrl,
        (e: string) => {
          toastStore.add({
            type: "success",
            message: `已成功新增 Outcome：${e}`,
            life: 10,
          });
          dialogStore.closeModal("newOutcome");
        },
        (err) => {
          toastStore.add({
            type: "error",
            message:
              err === "title duplicate"
                ? "Outcome 名稱已存在"
                : "上傳異常，請重新嘗試",
            life: 10,
          });
          dialogStore.closeModal("newOutcome");
        },
      );
    },
  );
};

const handleEditOutcome = (tag: Tag) => {
  dialogStore.openModal(
    "newOutcome",
    {
      title: "編輯 Outcome",
      detail: "",
      target: "",
      value: tag,
    },
    () => {
      topicStore.apiPatchTopicsOutcomes(
        dialogStore.describe.value?.title,
        dialogStore.describe.value?.description,
        dialogStore.describe.value?.exp,
        dialogStore.describe.value?.ctrl,
        (e: string) => {
          toastStore.add({
            type: "success",
            message: `已成功編輯 Outcome：${e}`,
            life: 10,
          });
          dialogStore.closeModal("newOutcome");
        },
        () => {
          toastStore.add({
            type: "error",
            message: `上傳異常，請重新嘗試`,
            life: 10,
          });
          dialogStore.closeModal("newOutcome");
        },
      );
    },
  );
};

const handleRemoveOutcome = (outcome: Tag) => {
  dialogStore.openModal(
    "deleteConfirm",
    {
      title: "確定要刪除此Outcome嗎？",
      detail: "刪除此Outcome也會刪除對應的Com_Out表",
      target: outcome.title,
    },
    () => {
      topicStore.apiDeleteTopicsOutcomes(
        outcome.title,
        (e: string) => {
          toastStore.add({
            type: "success",
            message: `已成功刪除 Outcome：${e}`,
            life: 10,
          });
          dialogStore.closeModal("deleteConfirm");
        },
        () => {
          toastStore.add({
            type: "error",
            message: `上傳異常，請重新嘗試`,
            life: 10,
          });
          dialogStore.closeModal("deleteConfirm");
        },
      );
    },
  );
};

const onRegenerate = (target: RegenerateType) => {
  const title = target === "interventions" ? "Intervention" : "Outcomes";
  dialogStore.openModal(
    "regenerate",
    {
      title: `確定要重新生成此${title}嗎？`,
      detail: "重新生成將會蓋過原本生成的內容",
      target,
    },
    () => {
      if (target === "interventions") {
        interventionGenerating.value = true;
      }
      if (target === "outcomes") {
        outcomesGenerating.value = true;
      }
      toastStore.add({
        type: "loading",
        message: `正在重新生成${target === "interventions" ? "介入措施" : "Outcomes"}，請勿重新整理或關閉網頁`,
        life: 10,
        note: target,
      });
      topicStore.apiPostTopicsRegenerateAll(target).then(() => {
        toastStore.remove(target);
        toastStore.add({
          type: "success",
          message: `成功生成${target === "interventions" ? "介入措施" : "Outcomes"}結果`,
          life: 10,
        });
        if (target === "interventions") {
          interventionGenerating.value = false;
        }
        if (target === "outcomes") {
          outcomesGenerating.value = false;
        }
      });
      dialogStore.closeModal("regenerate");
    },
  );
};

const analyze = () => {
  analyzeLoading.value = true;
  manageStore.apiPostTopicsAnalyze(
    topicStore.active.topic_id,
    () => {
      analyzeLoading.value = false;
      toastStore.add({
        type: "success",
        message: "正在開始生成",
        life: 10,
      });
    },
    () => {
      analyzeLoading.value = false;
      toastStore.add({
        type: "error",
        message: "生成失敗，請重新嘗試",
        life: 10,
      });
    },
  );
};

onMounted(() => {
  topicStore.apiGetTopicsDetail();
  topicStore.apiGetDefaultIntervention();
  manageStore.apiGetTopicsFiles(topicStore.active.topic_id);
});

let currentTopicId: string | null = null;

watch(
  () => topicStore.active.topic_id,
  (newId, oldId) => {
    if (oldId) {
      ws.unsubscribe(oldId, handler);
    }

    if (newId) {
      ws.subscribe(newId, handler);
      currentTopicId = newId;
    }
  },
  { immediate: true },
);

onUnmounted(() => {
  if (currentTopicId) {
    ws.unsubscribe(currentTopicId, handler);
  }
});
</script>
<template>
  <div class="manage">
    <div class="header">
      <div class="topic-name">{{ topicStore.active.name }}</div>
      <div class="action-wrapper">
        <button
          class="bg-n-5 btn-primary"
          type="button"
          @click="handleRemoveTopic"
        >
          <Icon icon="mi:delete" width="20" height="20" />
          <div>刪除</div>
        </button>
      </div>
      <div class="update-date">
        上傳日期：{{ formatDate(topicStore.active.created_at) }}
      </div>
    </div>
    <div class="main">
      <div class="section">
        <div class="title">File List</div>
        <TableFileList
          :title="topicStore.active.name"
          :file="manageStore.file"
          :updateAt="manageStore.updateAt"
          @remove="handleRemoveFile"
        />
      </div>
      <div class="section">
        <div class="title">
          Intervention Description
          <BtnReguard
            name="重新生成"
            disabledname="生成中"
            :disabled="interventionGenerating"
            @click="onRegenerate('interventions')"
          />
        </div>
        <ul class="tag-wrapper">
          <li class="tag">
            <button
              class="btn-secondary"
              type="button"
              @click="handleNewIntervention"
            >
              <Icon icon="ic:round-plus" width="20" height="20" />
              <div>新增</div>
            </button>
          </li>
          <li class="tag tag-btn" v-for="items in topicStore.interventions">
            <div class="flex align-center">
              <button
                class="remove-btn"
                type="button"
                @click="handleRemoveIntervention(items)"
              >
                <Icon
                  icon="material-symbols:close-rounded"
                  width="20"
                  height="20"
                />
              </button>
              <div class="division"></div>
              <button
                class="edit-btn"
                type="button"
                @click="handleEditIntervention(items)"
              >
                {{ items.title }}
              </button>
            </div>
          </li>
        </ul>
      </div>
      <div class="section">
        <div class="title">
          Outcomes
          <BtnReguard
            name="重新生成"
            disabledname="生成中"
            :disabled="outcomesGenerating"
            @click="onRegenerate('outcomes')"
          />
        </div>
        <ul class="tag-wrapper">
          <li class="tag">
            <button
              class="btn-secondary"
              type="button"
              @click="handleNewOutcome"
            >
              <Icon icon="ic:round-plus" width="20" height="20" />
              <div>新增</div>
            </button>
          </li>
          <li class="tag tag-btn" v-for="items in topicStore.outcomes">
            <div class="flex align-center">
              <button
                class="remove-btn"
                type="button"
                @click="handleRemoveOutcome(items)"
              >
                <Icon
                  icon="material-symbols:close-rounded"
                  width="20"
                  height="20"
                />
              </button>
              <div class="division"></div>
              <button
                class="edit-btn"
                type="button"
                @click="handleEditOutcome(items)"
              >
                {{ items.title }}
              </button>
            </div>
          </li>
        </ul>
      </div>
    </div>
    <div class="footer">
      <button
        class="btn-primary"
        :class="{
          'loading-bg': analyzeLoading,
        }"
        type="button"
        @click="analyze"
        :disabled="analyzeLoading"
      >
        <div class="icon">
          <img class="start-hol" :src="imgStartHol" alt="" />
          <img class="start" :src="imgStart" alt="" />
        </div>
        <div class="loading" v-if="analyzeLoading">
          生成中
          <div class="dot-wrapper">
            <div class="dot">.</div>
            <div class="dot">.</div>
            <div class="dot">.</div>
          </div>
        </div>
        <div v-else>生成</div>
      </button>
    </div>
  </div>
</template>
<style scoped lang="scss">
.manage {
  display: flex;
  flex-direction: column;
  row-gap: 10px;
  box-sizing: border-box;
  padding: 24px 48px;
  max-height: calc(100vh - 80px);
  overflow-y: auto;
  scrollbar-gutter: stable;
  .header {
    display: grid;
    grid-template-columns: auto auto;
    row-gap: 10px;
    .topic-name {
      display: flex;
      column-gap: 10px;
      font-family: Noto Sans TC;
      font-size: 32px;
      font-weight: 700;
      color: #000000;
    }
    .action-wrapper {
      display: flex;
      justify-content: end;
      align-items: center;
      column-gap: 10px;
    }
    .update-date {
      font-family: Noto Sans TC;
      font-size: 16px;
      font-weight: 700;
      color: var(--neutral-300);
    }
  }
  .main {
    display: flex;
    flex-direction: column;
    row-gap: 24px;
    .section {
      display: flex;
      flex-direction: column;
      row-gap: 10px;
      .title {
        display: flex;
        column-gap: 10px;
      }
      .tag-wrapper {
        display: flex;
        flex-wrap: wrap;
        gap: 10px;
        .tag {
          display: inline-block;
          &.tag-btn {
            height: 40px;
            border-radius: 8px;
            border: 1px solid var(--neutral-200);
            box-sizing: border-box;
            background: var(--neutral-000);
            overflow: hidden;
            .remove-btn {
              display: flex;
              justify-content: center;
              align-items: center;
              width: 36px;
              height: 40px;
              margin-right: -1px;
              &:hover {
                background: var(--neutral-100);
              }
              &:active {
                background: var(--neutral-200);
              }
            }
            .division {
              position: relative;
              width: 1px;
              height: 24px;
              background: var(--neutral-200);
            }
            .edit-btn {
              display: flex;
              justify-content: center;
              align-items: center;
              padding-right: 10px;
              padding-left: 10px;
              height: 40px;
              margin-left: -1px;

              &:hover {
                background: var(--neutral-100);
              }
              &:active {
                background: var(--neutral-200);
              }
            }
          }
        }
      }
    }
  }
  .footer {
    display: flex;
    justify-content: start;
    margin-top: 14px;
    .btn-primary {
      background: linear-gradient(108deg, #4cc1db 24.21%, #5ad05a 96.69%);

      &.loading-bg {
        background: linear-gradient(108deg, #34899c 24.21%, #3f933f 96.69%);
      }
      .icon {
        position: relative;
        width: 20px;
        height: 20px;
        .start-hol {
          position: absolute;
          left: 1.5px;
          bottom: 1.5px;
        }
        .start {
          position: absolute;
          top: 1.5px;
          right: 1.5px;
          animation-delay: 0.1s;
        }
      }
      &:hover {
        .icon {
          .start-hol {
            animation: blinking 0.7s infinite;
          }
          .start {
            animation: blinking 0.7s infinite;
          }
        }
      }
      &:disabled {
        opacity: 1;
        color: var(--neutral-000);
      }
      @keyframes blinking {
        0%,
        100% {
          scale: 1;
        }
        50% {
          scale: 0;
        }
      }
    }
    .loading {
      display: flex;
      .dot-wrapper {
        display: flex;
        .dot {
          animation: jump 2s infinite;
          @for $i from 1 through 3 {
            &:nth-of-type(#{$i}) {
              animation-delay: $i * 0.1s;
            }
          }
          @keyframes jump {
            0%,
            40% {
              transform: translateY(0px);
            }
            20% {
              transform: translateY(-8px);
            }
          }
        }
      }
    }
  }
}
</style>

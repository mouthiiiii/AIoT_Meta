<script setup lang="ts">
import { onMounted, reactive } from "vue";
import { useRouter } from "vue-router";
import { Icon } from "@iconify/vue";
import { useTopicStore } from "../stores/topic";
import { useResultStore } from "../stores/result";
import { useManageStore } from "../stores/manage";
import { useDialogStore } from "../stores/dialog";
import { useSidebarStore } from "../stores/sidebar";
import { useToastStore } from "../stores/toast";
import TopicFolder from "../components/TopicFolder.vue";
import type { TopicItem } from "../types/topic";

const router = useRouter();
const topicStore = useTopicStore();
const resultStore = useResultStore();
const manageStore = useManageStore();
const dialogStore = useDialogStore();
const sidebarStore = useSidebarStore();
const toastStore = useToastStore();

const actionList = (item: TopicItem) => {
  return reactive([
    {
      name: "Topic管理",
      fn: () => {
        console.log(item);
        topicStore.setActive(item);
        topicStore.setTarget(0);
        topicStore.apiGetTopicsDetail();
        manageStore.apiGetTopicsFiles(topicStore.active.topic_id);
        manageStore.setUpdateAt("");
        router.push("/manage");
      },
    },
    {
      name: "結果",
      fn: () => {
        topicStore.setActive(item);
        topicStore.setTarget(1);
        topicStore.apiGetTopicsDetail();
        resultStore.apiGetTopicsResultsTable1(topicStore.active.topic_id);
        manageStore.apiGetTopicsFiles(topicStore.active.topic_id);
        router.push("/result");
      },
    },
  ]);
};

const onNew = () => {
  dialogStore.openModal(
    "newTopic",
    {
      title: "新增Topic",
      detail: "",
      target: "",
    },
    () => {
      topicStore.apiPostTopics(
        dialogStore.describe.value?.title,
        (name: string) => {
          toastStore.add({
            type: "success",
            message: `已成功新增 Topic：${name}`,
            life: 10,
          });
          dialogStore.closeModal("newTopic");
        },
        () => {
          toastStore.add({
            type: "error",
            message: `上傳異常，請重新嘗試`,
            life: 10,
          });
          dialogStore.closeModal("newTopic");
        },
      );
    },
  );
};

onMounted(async () => {
  const activeTopic = localStorage.getItem("activeTopic");
  const activeTarget = localStorage.getItem("activeTarget");
  if (activeTopic && activeTarget) {
    topicStore.setActive(JSON.parse(activeTopic));
    topicStore.setTarget(JSON.parse(activeTarget));
  }
  await topicStore.apiGetTopics();
});
</script>
<template>
  <div
    class="topic-list"
    :style="{
      width: sidebarStore.open ? '300px' : '0',
    }"
  >
    <div class="header">
      <div>Topic 列表</div>
      <button
        class="btn-icon"
        type="button"
        @click="sidebarStore.toggleOpen"
        v-if="sidebarStore.open"
      >
        <Icon
          icon="material-symbols:dehaze-rounded"
          width="24"
          height="24"
          color="var(--neutral-400)"
        />
      </button>
    </div>
    <div class="main">
      <button class="btn-primary" type="button" @click="onNew">
        <Icon
          icon="ic:round-plus"
          width="20"
          height="20"
          color="var(--neutral-000)"
        />新增
      </button>
      <ul class="list-wrapper">
        <li v-for="items in topicStore.list">
          <TopicFolder
            :items="items"
            :isActive="topicStore.active.topic_id === items.topic_id"
            :target="topicStore.target"
            :list="actionList(items)"
          />
        </li>
      </ul>
    </div>
  </div>
</template>
<style lang="scss" scoped>
.topic-list {
  width: 300px;
  height: 100vh;
  border-right: 1px solid var(--neutral-200);
  display: flex;
  flex-direction: column;
  transition: width 0.3s;
  overflow: hidden;
  .header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    width: 300px;
    height: 80px;
    padding: 20px 20px;
    box-sizing: border-box;
    font-family: Noto Sans TC;
    font-size: 16px;
    font-weight: 400;
    color: var(--neutral-500);
    border-bottom: 1px solid var(--neutral-200);
    .btn-icon {
      scale: 0;
      animation: largeIn 0.3s forwards;
      animation-delay: 0.3s;
      @keyframes largeIn {
        0% {
          scale: 0;
        }
        100% {
          scale: 1;
        }
      }
    }
  }
  .main {
    width: 300px;
    padding: 20px;
    padding-right: 14px;
    max-height: calc(100vh - 80px);
    box-sizing: border-box;
    display: grid;
    row-gap: 12px;
    .btn-primary {
      width: fit-content;
      height: 40px;
    }
    .list-wrapper {
      display: flex;
      flex-direction: column;
      row-gap: 12px;
      width: 100%;
      height: 100%;
      padding-right: 6px;
      overflow-y: auto;
      scrollbar-gutter: stable;
    }
  }
}
</style>

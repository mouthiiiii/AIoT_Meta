<script lang="ts" setup>
import { computed, ref } from "vue";
import { Icon } from "@iconify/vue";
import { useRoute, useRouter } from "vue-router";
import { useTopicStore } from "../stores/topic";
import Tab from "../components/Tab.vue";
import { formatDate } from "../composable/date";

const route = useRoute();
const router = useRouter();
const topicStore = useTopicStore();

const activeTab = computed<number>(() => {
  return route.fullPath.includes("table2")
    ? 1
    : route.fullPath.includes("table3")
      ? 2
      : 0;
});

const tabList = ref([
  {
    icon: "mi:table",
    text: "Table 1-研究特徵",
  },
  {
    icon: "mi:table",
    text: "Table 2-結果抽取",
  },
  {
    icon: "mi:table",
    text: "Table 3-Rob評估",
  },
]);

const exportTopics = () => {
  topicStore.apiGetTopicsExport();
};

const handleTabChange = (e: { element: string; index: number }) => {
  switch (e.index) {
    case 0:
      router.push("/result");
      break;
    case 1:
      router.push("/result/table2");
      break;
    case 2:
      router.push("/result/table3");
      break;
    default:
      break;
  }
};
</script>
<template>
  <div class="result">
    <div class="header">
      <div>
        <div class="topic-name">{{ topicStore.active.name }}</div>
        <div class="update-date">
          上傳日期：{{ formatDate(topicStore.active.created_at) }}
        </div>
      </div>
      <button class="btn-primary" type="button" @click="exportTopics">
        <Icon icon="material-symbols:download-rounded" width="20" height="20" />
        <div>匯出</div>
      </button>
    </div>
    <Tab :list="tabList" :defaultItem="activeTab" @change="handleTabChange" />
    <router-view></router-view>
  </div>
</template>
<style lang="scss" scoped>
.result {
  display: flex;
  flex-direction: column;
  row-gap: 10px;
  box-sizing: border-box;
  padding: 24px 48px;
  height: calc(100vh - 80px);
  overflow-y: auto;
  overflow-x: hidden;
  scrollbar-gutter: stable;
  .header {
    display: flex;
    justify-content: space-between;
    row-gap: 10px;
    .topic-name {
      display: flex;
      column-gap: 10px;
      font-family: Noto Sans TC;
      font-size: 32px;
      font-weight: 700;
      color: #000000;
    }
    .update-date {
      font-family: Noto Sans TC;
      font-size: 16px;
      font-weight: 700;
      color: var(--neutral-300);
    }
  }
}
</style>

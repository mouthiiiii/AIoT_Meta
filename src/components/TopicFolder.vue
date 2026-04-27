<script setup lang="ts">
import { ref, watch } from "vue";
import { Icon } from "@iconify/vue";
import type { TopicItem } from "../types/topic";
import { formatDate } from "../composable/date";

const props = withDefaults(
  defineProps<{
    items: TopicItem;
    target?: number;
    list: {
      name: string;
      fn: () => void;
    }[];
    isActive: boolean;
  }>(),
  {},
);

const isExpanded = ref<boolean>(false);

const openFolder = () => {
  if (props.isActive) return;
  isExpanded.value = !isExpanded.value;
};
watch(
  () => props.isActive,
  (newVal) => {
    if (newVal) {
      isExpanded.value = false;
    }
  },
);
</script>
<template>
  <div class="topic-folder" :class="{ active: isActive }">
    <button class="list-items" type="button" @click="openFolder">
      <Icon
        icon="mdi:folder-outline"
        width="20"
        height="20"
        :color="isActive ? 'var(--primary-500)' : 'var(--neutral-200)'"
      />
      <div>
        <div class="name">{{ items.name }}</div>
        <div class="add_date">{{ formatDate(items.created_at) }}</div>
      </div>
    </button>
    <ul class="action-wrapper" :class="{ expand: isExpanded || isActive }">
      <li
        class="action-items"
        :class="{ active: isActive, activeBg: target === index && isActive }"
        v-for="(elements, index) in list"
        :key="elements.name"
      >
        <button class="w-100" type="button" @click="elements.fn">
          {{ elements.name }}
        </button>
      </li>
    </ul>
  </div>
</template>
<style lang="scss" scoped>
.topic-folder {
  border-radius: 8px;
  border: 1px solid var(--neutral-200);
  background: var(--neutral-000);
  overflow: hidden;
  &.active {
    border: 1px solid var(--primary-300);
  }
  .list-items {
    display: grid;
    grid-template-columns: 20px 1fr;
    column-gap: 10px;
    width: 100%;
    padding: 16px 20px;
    box-sizing: border-box;
    .name {
      font-family: Noto Sans TC;
      font-size: 16px;
      font-weight: 400;
      color: var(--neutral-500);
    }
    .status {
      font-family: Noto Sans TC;
      font-size: 14px;
      color: var(--neutral-300);
    }
    .add_date {
      font-family: Noto Sans TC;
      font-size: 14px;
      color: var(--neutral-400);
    }
  }
  .action-wrapper {
    max-height: 0;
    overflow: hidden;
    transition: max-height 0.3s ease-in-out;
    &.expand {
      max-height: 200px;
    }
    .action-items {
      border-top: 1px solid var(--neutral-200);
      padding: 8px 20px;
      box-sizing: border-box;
      display: flex;
      justify-content: start;
      align-items: center;
      &.active {
        border-top: 1px solid var(--primary-300);
      }
      &.activeBg {
        background: var(--primary-100);
      }
    }
  }
}
</style>

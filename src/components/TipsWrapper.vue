<script setup lang="ts">
import { Icon } from "@iconify/vue";

withDefaults(
  defineProps<{
    title: string;
    describe: string;
  }>(),
  {
    title: "提示",
    describe: "",
  },
);
</script>
<template>
  <div class="tips-wrapper">
    <Icon
      icon="mingcute:warning-line"
      width="20"
      height="20"
      color="var(--primary-400)"
    />
    <div>
      <div class="title">{{ title }}</div>
      <div class="describe">
        {{ describe }}
      </div>
    </div>
  </div>
</template>
<style lang="scss" scoped>
.tips-wrapper {
  display: grid;
  grid-template-columns: auto 1fr;
  column-gap: 10px;
  border: 1px solid var(--primary-200);
  border-radius: 8px;
  background: var(--primary-100);
  padding: 16px 20px;
  animation: bottomIn 0.4s ease-in-out;
  @keyframes bottomIn {
    0% {
      opacity: 0;
      transform: translateY(5px);
      scale: 0.995;
    }
    70% {
      opacity: 1;
      transform: translateY(-2px);
      scale: 1.005;
    }
    100% {
      opacity: 1;
      transform: translateY(0);
      scale: 1;
    }
  }
  .title {
    font-family: Noto Sans TC;
    font-size: 16px;
    color: var(--primary-500);
  }
  .describe {
    font-family: Noto Sans TC;
    font-size: 14px;
    color: var(--neutral-400);
  }
}
</style>

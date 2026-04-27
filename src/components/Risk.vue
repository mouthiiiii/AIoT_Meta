<script lang="ts" setup>
import { Icon } from "@iconify/vue";
import type { Judgment } from "../types/topic";
const props = withDefaults(
  defineProps<{
    module?: Judgment;
  }>(),
  {
    module: "Low",
  },
);
</script>
<template>
  <div
    class="risk"
    :class="{
      high: module === 'High',
      some_concerns: module === 'Some concerns',
      low: module === 'Low',
    }"
  >
    <Icon
      :icon="
        module === 'High'
          ? 'meteor-icons:minus'
          : module === 'Some concerns'
            ? 'bi:question'
            : 'ic:round-plus'
      "
      width="30"
      height="30"
      color="var(--neutral-500)"
    />
  </div>
</template>
<style lang="scss" scoped>
.risk {
  border-radius: 50%;
  padding: 4px;
  width: 38px;
  height: 38px;
  box-sizing: border-box;
  &.low {
    background: var(--success-300);
  }
  &.high {
    background: var(--danger-300);
  }
  &.some_concerns {
    background: var(--remind-300);
  }
}
</style>

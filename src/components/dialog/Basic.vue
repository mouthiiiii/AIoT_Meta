<script setup lang="ts">
import { Icon } from "@iconify/vue";
import { useDialogStore } from "../../stores/dialog";

const props = withDefaults(
  defineProps<{
    submit: () => void;
    close: () => void;
    data: Record<string, any>;
  }>(),
  {},
);

const dialogStore = useDialogStore();
</script>
<template>
  <div class="basic">
    <div class="card">
      <div class="header">
        <div>
          <div class="title">{{ dialogStore.describe.title }}</div>
        </div>
        <button class="btn-icon" type="button" @click="close">
          <Icon icon="material-symbols:close-rounded" width="20" height="20" />
        </button>
      </div>
      <div class="main">
        <slot></slot>
      </div>
      <div class="footer">
        <button class="btn-secondary" type="button" @click="close">
          <Icon icon="material-symbols:close-rounded" width="20" height="20" />
          <div>取消</div>
        </button>
        <button
          class="btn-primary bg-n-5"
          type="button"
          @click="submit"
          :disabled="data.length === 0"
        >
          <Icon icon="material-symbols:check-rounded" width="20" height="20" />
          <div>確定</div>
        </button>
      </div>
    </div>
  </div>
</template>
<style scoped lang="scss">
.basic {
  .card {
    position: relative;
    z-index: 10;
    display: flex;
    flex-direction: column;
    row-gap: 36px;
    padding: 48px;
    border-radius: 24px;
    background: var(--neutral-000);
    .header {
      display: flex;
      justify-content: space-between;
      align-items: start;
      .title {
        font-size: 20px;
        font-weight: 700;
        color: #000000;
      }
      .detail {
        font-size: 16px;
        font-weight: 400;
        color: var(--neutral-300);
      }
    }
    .footer {
      display: flex;
      justify-content: end;
      align-items: center;
      column-gap: 10px;
    }
  }
}
</style>

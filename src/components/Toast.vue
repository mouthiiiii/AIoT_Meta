<script setup lang="ts">
import { Icon } from "@iconify/vue";
import { useToastStore } from "../stores/toast";

const toastStore = useToastStore();

const closeItems = (index: number) => {
  toastStore.close(index);
};
</script>
<template>
  <div class="toast">
    <div
      class="toast-items"
      :class="{
        hidden: items.life <= 1,
        loading: items.type === 'loading',
        success: items.type === 'success',
        warning: items.type === 'warning',
        error: items.type === 'error',
      }"
      v-for="(items, index) in toastStore.items"
    >
      <div class="icon">
        <Icon
          icon="material-symbols:check-rounded"
          width="20"
          height="20"
          color="var(--success-500)"
          v-if="items.type === 'success'"
        />
        <Icon
          icon="line-md:loading-loop"
          width="20"
          height="20"
          color="var(--neutral-500)"
          v-if="items.type === 'loading'"
        />
        <Icon
          icon="mingcute:warning-line"
          width="20"
          height="20"
          color="var(--danger-500)"
          v-if="items.type === 'error'"
        />
      </div>
      <div class="message">
        <div>{{ items.message }}</div>
        <button class="close-btn" type="button" @click="closeItems(index)">
          <Icon
            icon="material-symbols:close-rounded"
            width="20"
            height="20"
            color="var(--neutral-400)"
          />
        </button>
      </div>
    </div>
  </div>
</template>
<style scoped lang="scss">
.toast {
  position: fixed;
  z-index: 99999;
  right: 34px;
  bottom: 40px;
  display: flex;
  flex-direction: column;
  .toast-items {
    display: grid;
    grid-template-columns: 24px 1fr;
    column-gap: 10px;
    width: 300px;
    box-sizing: border-box;
    padding: 10px;
    border-radius: 8px;
    border: 1px solid var(--neutral-200);
    max-height: 120px;
    transform: translateX(0px);
    margin-top: 10px;
    overflow: hidden;
    &.hidden {
      margin-top: 0;
      padding: 0;
      max-height: 0;
      transform: translateX(200px);
      opacity: 0;
      transition:
        margin-top 0.3s,
        max-height 0.3s,
        opacity 0.3s,
        transform 0.3s;
      transition-delay: max-height 0.3s;
    }
    &.loading {
      background: rgba(255, 255, 255, 0.9);
    }
    &.success {
      background: var(--success-100);
    }
    &.warning {
      background: var(--remind-100);
    }
    &.error {
      background: var(--danger-100);
      color: var(--danger-500);
    }

    .icon {
      width: 24px;
      height: 24px;
      display: flex;
      justify-content: center;
      align-items: center;
    }
    .message {
      display: grid;
      grid-template-columns: 1fr 24px;

      .close-btn {
        width: 24px;
        height: 24px;
        display: flex;
        justify-content: center;
        align-items: center;
      }
    }
  }
}
</style>

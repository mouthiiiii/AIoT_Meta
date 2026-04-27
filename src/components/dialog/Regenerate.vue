<script setup lang="ts">
import { Icon } from "@iconify/vue";
import { useDialogStore } from "../../stores/dialog";

const dialogStore = useDialogStore();

const close = () => {
  dialogStore.closeModal("regenerate");
};

const submit = () => {
  dialogStore.confirmCallback?.();
};
</script>
<template>
  <div class="regenerate" v-if="dialogStore.status.regenerate">
    <div class="card">
      <div class="header">
        <div class="title">
          {{ dialogStore.describe.title || "確定要重新生成此Intervention嗎？" }}
        </div>
        <div class="detail">
          {{
            dialogStore.describe.detail || "確定要重新生成此Intervention嗎？"
          }}
        </div>
      </div>
      <div class="footer">
        <button class="btn-secondary" type="button" @click="close">
          <Icon icon="material-symbols:close-rounded" width="20" height="20" />
          <div>取消</div>
        </button>
        <button class="btn-primary" type="button" @click="submit">
          <Icon icon="mingcute:ai-line" width="20" height="20" />
          <div>確定生成</div>
        </button>
      </div>
    </div>
  </div>
</template>
<style scoped lang="scss">
.regenerate {
  .card {
    position: relative;
    z-index: 10;
    display: flex;
    flex-direction: column;
    row-gap: 36px;
    padding: 48px;
    border: 1px solid var(--primary-500);
    box-sizing: border-box;
    border-radius: 24px;
    background: var(--neutral-000);
    width: 600px;
    .header {
      display: flex;
      flex-direction: column;
      row-gap: 10px;
      align-items: center;
      .title {
        font-size: 20px;
        font-weight: 700;
        line-height: 32px;
        color: #000;
      }
      .detail {
        color: var(--primary-500);
        font-size: 16px;
        font-weight: 400;
        line-height: 24px;
      }
    }
    .footer {
      display: grid;
      grid-template-columns: 1fr 1fr;
      column-gap: 10px;
    }
  }
}
</style>

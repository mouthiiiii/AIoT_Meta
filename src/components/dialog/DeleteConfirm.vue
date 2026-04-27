<script setup lang="ts">
import { Icon } from "@iconify/vue";
import { useDialogStore } from "../../stores/dialog";

const dialogStore = useDialogStore();

const cancel = () => {
  dialogStore.closeModal("deleteConfirm");
};

const confirm = () => {
  if (dialogStore.confirmCallback) {
    dialogStore.confirmCallback();
  }
};
</script>
<template>
  <div class="delete-confirm" v-if="dialogStore.status.deleteConfirm">
    <div class="card">
      <div class="header">
        <div class="title">{{ dialogStore.describe.title }}</div>
        <div class="detail">{{ dialogStore.describe.detail }}</div>
      </div>
      <div class="main">{{ dialogStore.describe.target }}</div>
      <div class="footer">
        <button class="btn-secondary" type="button" @click="cancel">
          <Icon icon="material-symbols:close-rounded" width="20" height="20" />
          <div>取消</div>
        </button>
        <button class="btn-primary bg-d-3" type="button" @click="confirm">
          <Icon icon="mi:delete" width="20" height="20" />
          <div>確定刪除</div>
        </button>
      </div>
    </div>
  </div>
</template>
<style lang="scss" scoped>
.delete-confirm {
  .card {
    position: relative;
    z-index: 10;
    display: flex;
    flex-direction: column;
    row-gap: 36px;
    padding: 48px;
    box-sizing: border-box;
    border: 1px solid var(--danger-300);
    border-radius: 24px;
    background: var(--neutral-000);
    .header {
      display: flex;
      flex-direction: column;
      row-gap: 10px;
      text-align: center;
      font-family: Noto Sans TC;

      .title {
        font-size: 20px;
        font-weight: 700;
        color: #000000;
      }
      .detail {
        font-size: 16px;
        font-weight: 400;
        color: var(--danger-300);
      }
    }
    .main {
      font-size: 16px;
      font-weight: 400;
      text-align: center;
      color: var(--neutral-500);
    }
    .footer {
      display: grid;
      grid-template-columns: 50% 50%;
      column-gap: 10px;
      min-width: 432px;
    }
  }
}
</style>

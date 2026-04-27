<script setup lang="ts">
import { computed } from "vue";
import Basic from "./Basic.vue";
import { useDialogStore } from "../../stores/dialog";
import type { Tag } from "../../types/topic";

const dialogStore = useDialogStore();

const data = computed<Tag>(() => {
  return {
    title: dialogStore.describe.value?.title,
    description: dialogStore.describe.value?.description,
  };
});

const handleTitleChange = (val: string) => {
  dialogStore.setDescribeValue({
    title: val,
    description: data.value.description,
  });
};

const close = () => {
  dialogStore.closeModal("newTopic");
};

const submit = () => {
  if (dialogStore.confirmCallback) {
    dialogStore.confirmCallback();
  }
  dialogStore.closeModal("newTopic");
};
</script>
<template>
  <Basic
    v-if="dialogStore.status.newTopic"
    :close="close"
    :submit="submit"
    :data="data"
  >
    <div class="new-topic">
      <div>Title</div>
      <input
        class="input-custom"
        type="text"
        placeholder="請輸入文字"
        v-model="data.title"
        @input="handleTitleChange(($event.target as HTMLInputElement).value)"
      />
    </div>
  </Basic>
</template>
<style lang="scss" scoped>
.new-topic {
  display: flex;
  flex-direction: column;
  row-gap: 10px;
  .input-custom {
    border: none;
    background: var(--neutral-100);
    border-radius: 8px;
    padding-right: 10px;
    padding-left: 10px;
    width: 432px;
    height: 40px;
    font-size: 16px;
    font-weight: 400;
    color: var(--neutral-500);
    box-sizing: border-box;
    &:focus-within {
      border: 1px solid var(--primary-500);
    }
    &::placeholder {
      color: var(--neutral-300);
    }
  }
}
</style>

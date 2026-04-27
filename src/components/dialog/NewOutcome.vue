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
    exp: dialogStore.describe.value?.exp ?? "",
    ctrl: dialogStore.describe.value?.ctrl ?? "",
  };
});

const handleTitleChange = (val: string) => {
  dialogStore.setDescribeValue({
    title: val,
    description: data.value.description,
    exp: data.value.exp,
    ctrl: data.value.ctrl,
  });
};

const handleExpChange = (val: string) => {
  dialogStore.setDescribeValue({
    title: data.value.title,
    description: data.value.description,
    exp: val,
    ctrl: data.value.ctrl,
  });
};

const handleCtrlChange = (val: string) => {
  dialogStore.setDescribeValue({
    title: data.value.title,
    description: data.value.description,
    exp: data.value.exp,
    ctrl: val,
  });
};

const handleDescriptionChange = (val: string) => {
  dialogStore.setDescribeValue({
    title: data.value.title,
    description: val,
    exp: data.value.exp,
    ctrl: data.value.ctrl,
  });
};

const close = () => {
  dialogStore.closeModal("newOutcome");
};

const submit = () => {
  if (dialogStore.confirmCallback) {
    dialogStore.confirmCallback();
  }
};
</script>
<template>
  <Basic
    v-if="dialogStore.status.newOutcome"
    :close="close"
    :submit="submit"
    :data="data"
  >
    <div class="flex flex-d gap-y-10">
      <div class="new-outcome">
        <div>Title</div>
        <input
          class="input-custom"
          :class="{
            edit: dialogStore.describe.title === '編輯 Outcome',
          }"
          type="text"
          placeholder="請輸入文字"
          :readonly="dialogStore.describe.title === '編輯 Outcome'"
          v-model="data.title"
          @input="handleTitleChange(($event.target as HTMLInputElement).value)"
        />
      </div>
      <div class="new-outcome">
        <div>實驗組</div>
        <input
          class="input-custom"
          type="text"
          placeholder="請輸入文字"
          v-model="data.exp"
          @input="handleExpChange(($event.target as HTMLInputElement).value)"
        />
      </div>
      <div class="new-outcome">
        <div>對照組</div>
        <input
          class="input-custom"
          type="text"
          placeholder="請輸入文字"
          v-model="data.ctrl"
          @input="handleCtrlChange(($event.target as HTMLInputElement).value)"
        />
      </div>
      <div class="flex flex-d gap-y-10">
        <div>Description</div>
        <div class="description">
          <textarea
            v-model="data.description"
            placeholder="請輸入說明"
            @input="
              handleDescriptionChange(
                ($event.target as HTMLTextAreaElement).value,
              )
            "
          ></textarea>
        </div>
      </div>
    </div>
  </Basic>
</template>
<style lang="scss" scoped>
.new-outcome {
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
    &:focus-within,
    &.focusBorder {
      border: 1px solid var(--primary-500);
    }
    &::placeholder {
      color: var(--neutral-300);
    }
    &.edit {
      color: var(--neutral-200);
      background: var(--neutral-000);
      border: 1px solid var(--neutral-200);
    }
  }
}
.description {
  padding: 3px;
  border-radius: 8px;
  border: none;
  background-color: var(--neutral-100);
  height: 96px;
  font-size: 16px;
  color: var(--neutral-500);
  box-sizing: border-box;
  &:focus-within {
    border: 1px solid var(--primary-500);
  }
  textarea {
    padding: 3px 7px;
    border: none;
    resize: none;
    outline: none;
    box-sizing: border-box;
    background: transparent;
    width: 100%;
    height: 100%;
    font-family: inherit;
    font-size: 16px;
    color: var(--neutral-500);
    &::-webkit-scrollbar {
      width: 3px;
      height: 1px;
    }
    &::placeholder {
      color: var(--neutral-300);
      font-size: 16px;
    }
  }
}
</style>

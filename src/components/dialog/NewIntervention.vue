<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from "vue";
import { Icon } from "@iconify/vue";
import Basic from "./Basic.vue";
import { useDialogStore } from "../../stores/dialog";
import { useTopicStore } from "../../stores/topic";
import type { Tag } from "../../types/topic";

const dialogStore = useDialogStore();
const topicStore = useTopicStore();

const data = computed<Tag>(() => {
  return {
    title: dialogStore.describe.value?.title,
    description: dialogStore.describe.value?.description,
  };
});

const optionOpen = ref<boolean>(false);

const toggleOption = () => {
  optionOpen.value = !optionOpen.value;
};

const handleOptionClick = (items: Tag) => {
  console.log(items);
  dialogStore.setDescribeValue(items);
  optionOpen.value = false;
};

const handleTitleChange = (val: string) => {
  dialogStore.setDescribeValue({
    title: val,
    description: data.value.description,
  });
};

const handleDescriptionChange = (val: string) => {
  dialogStore.setDescribeValue({
    title: data.value.title,
    description: val,
  });
};

const close = () => {
  dialogStore.closeModal("newIntervention");
  optionOpen.value = false;
};

const submit = async () => {
  if (dialogStore.confirmCallback) {
    dialogStore.confirmCallback();
  }
  close();
};

onBeforeUnmount(() => {
  optionOpen.value = false;
});
</script>
<template>
  <Basic
    v-if="dialogStore.status.newIntervention"
    :close="close"
    :submit="submit"
    :data="data"
  >
    <div class="new-intervention">
      <div class="flex flex-d gap-y-10">
        <div>Title</div>
        <div class="select">
          <div
            class="input-custom"
            :class="{
              edit:
                dialogStore.describe.title === '編輯 Intervention Description',
              focusBorder: optionOpen,
            }"
          >
            <input
              type="text"
              placeholder="請輸入文字"
              v-model="data.title"
              :readonly="
                dialogStore.describe.title === '編輯 Intervention Description'
              "
              @input="
                handleTitleChange(($event.target as HTMLInputElement).value)
              "
            />
            <button
              class="circle-btn"
              :class="{ active: optionOpen }"
              type="button"
              @click="toggleOption"
              :disabled="
                dialogStore.describe.title === '編輯 Intervention Description'
              "
            >
              <Icon icon="mingcute:down-line" width="20" height="20" />
            </button>
          </div>
          <ul class="option-wrapper" v-if="optionOpen">
            <li v-for="items in topicStore.defaultInterventions">
              <button
                class="option-items"
                type="button"
                @click="handleOptionClick(items)"
              >
                {{ items.title }}
              </button>
            </li>
          </ul>
        </div>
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
.new-intervention {
  display: flex;
  flex-direction: column;
  row-gap: 24px;
  .select {
    position: relative;
    .input-custom {
      display: grid;
      grid-template-columns: 1fr 28px;
      align-items: center;
      border: none;
      background: var(--neutral-100);
      border-radius: 8px;
      padding-right: 10px;
      padding-left: 10px;
      width: 432px;
      height: 40px;
      box-sizing: border-box;
      &:focus-within,
      &.focusBorder {
        border: 1px solid var(--primary-500);
      }
      input {
        border: none;
        background: transparent;
        font-size: 16px;
        font-weight: 400;
        color: var(--neutral-500);
        &::placeholder {
          color: var(--neutral-300);
        }
      }
      .circle-btn {
        display: flex;
        justify-content: center;
        align-items: center;
        border-radius: 50%;
        transition:
          background 0.3s,
          rotate 0.3s;
        width: 28px;
        height: 28px;
        color: var(--neutral-400);
        &.active {
          background: var(--neutral-200);
          rotate: -180deg;
        }
      }
      &.edit {
        background: var(--neutral-000);
        border: 1px solid var(--neutral-200);
        input {
          color: var(--neutral-200);
        }
        .circle-btn {
          color: var(--neutral-200);
        }
      }
    }
    .option-wrapper {
      position: absolute;
      z-index: 10;
      width: 100%;
      margin-top: 10px;
      border-radius: 8px;
      background: #fff;
      box-shadow: 2px 2px 8px 0 rgba(0, 0, 0, 0.25);
      li {
        .option-items {
          width: 100%;
          padding: 6px 10px;
        }
        &:not(:last-of-type) {
          .option-items {
            border-bottom: 1px solid var(--neutral-200);
          }
        }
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
}
</style>

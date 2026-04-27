<script setup lang="ts">
import { reactive, toRaw } from "vue";
import { Icon } from "@iconify/vue";
import { useDialogStore } from "../../stores/dialog";
import { useTopicStore } from "../../stores/topic";
import { useToastStore } from "../../stores/toast";
import { useManageStore } from "../../stores/manage";

const dialogStore = useDialogStore();
const topicStore = useTopicStore();
const toastStore = useToastStore();
const manageStore = useManageStore();

const file = reactive<{
  htmlRef: HTMLInputElement | null;
  files: File[];
  onDrop: (e: DragEvent) => void;
  onChange: (e: Event) => void;
  remove: (e: number) => void;
  clear: () => void;
}>({
  htmlRef: null,
  files: [],
  onDrop: (e: DragEvent) => {
    console.log("ondrop");
    e.preventDefault();
    if (!file.htmlRef || !e.dataTransfer?.files.length) return;

    const dt = new DataTransfer();
    for (const file of e.dataTransfer.files) {
      dt.items.add(file);
    }

    file.htmlRef.files = dt.files;
    file.htmlRef.dispatchEvent(new Event("change"));
  },
  onChange: (e: Event) => {
    const input = e.target as HTMLInputElement;
    const files = input.files;
    if (!files) return;

    for (const item of files) {
      file.files.push(item);
    }
    input.value = "";
  },
  remove: (index: number) => {
    file.files.splice(index, 1);
  },
  clear: () => {
    file.files = [];
  },
});

const close = () => {
  file.clear();
  dialogStore.closeModal("uploadFile");
};

const handleChose = () => {
  file.htmlRef?.click();
};

const sumbit = async () => {
  if (file.files.length > 30) {
    toastStore.add({
      type: "error",
      message: "單次批量上傳檔案上限為30",
      life: 10,
    });
    return;
  }
  const formData = new FormData();
  formData.append("topic", topicStore.active.name);
  formData.append("topic_id", topicStore.active.topic_id);

  for (let i = 0; i < file.files.length; i++) {
    if (
      file.files[i]?.type !== "application/pdf" ||
      !file.files[i]?.name.toLowerCase().endsWith(".pdf")
    ) {
      toastStore.add({
        type: "error",
        message: "請勿上傳非 PDF 檔",
        life: 10,
      });
      return;
    }
    formData.append(`files${i + 1}`, toRaw(file.files[i] as Blob));
  }
  await manageStore.apiPostBatchUpload(
    formData,
    () => {
      toastStore.add({
        type: "success",
        message: "上傳成功",
        life: 10,
      });
      close();
    },
    () => {
      toastStore.add({
        type: "error",
        message: "上傳失敗",
        life: 10,
      });
      close();
    },
  );
};
</script>
<template>
  <div class="upload-file" v-if="dialogStore.status.uploadFile">
    <div class="card">
      <div class="header">
        <div>
          <div class="title">{{ dialogStore.describe.title }}</div>
          <div class="detail">{{ dialogStore.describe.detail }}</div>
        </div>
        <button class="btn-icon" type="button" @click="close">
          <Icon icon="material-symbols:close-rounded" width="20" height="20" />
        </button>
      </div>
      <div class="main">
        <input
          :ref="(el) => (file.htmlRef = el as HTMLInputElement)"
          accept=".pdf"
          type="file"
          multiple
          hidden
          @change="file.onChange"
        />
        <div class="dropzone" @dragover.prevent @drop="file.onDrop">
          <Icon
            icon="material-symbols:upload-rounded"
            width="60"
            height="60"
            color="var(--neutral-300)"
          />
          <div class="color-n-3">拖放PDF檔案至此，或</div>
          <button class="btn-secondary" type="button" @click="handleChose">
            選擇檔案
          </button>
        </div>
        <ul class="file-wrapper">
          <li
            class="file"
            v-if="file.files.length"
            v-for="(files, index) in file.files"
          >
            <div class="name">{{ files.name }}</div>
            <button class="btn-icon" type="button" @click="file.remove(index)">
              <Icon
                icon="material-symbols:close-rounded"
                width="20"
                height="20"
              />
            </button>
          </li>
        </ul>
      </div>
      <div class="footer">
        <button class="btn-secondary" type="button" @click="close">
          <Icon icon="material-symbols:close-rounded" width="20" height="20" />
          <div>取消</div>
        </button>
        <button
          class="btn-primary bg-n-5"
          type="button"
          @click="sumbit"
          :disabled="file.files.length === 0"
        >
          <Icon icon="material-symbols:upload-rounded" width="20" height="20" />
          <div>上傳</div>
        </button>
      </div>
    </div>
  </div>
</template>
<style lang="scss" scoped>
.upload-file {
  .card {
    position: relative;
    z-index: 10;
    display: flex;
    flex-direction: column;
    row-gap: 36px;
    padding: 48px;
    box-sizing: border-box;
    border-radius: 24px;
    background: var(--neutral-000);
    width: 600px;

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
    .main {
      display: flex;
      flex-direction: column;
      row-gap: 10px;
      .dropzone {
        border: 2px dashed var(--neutral-200);
        background: #fff;
        border-radius: 8px;
        display: flex;
        flex-direction: column;
        row-gap: 20px;
        justify-content: center;
        align-items: center;
        width: 504px;
        height: 238px;
      }
      .file-wrapper {
        display: flex;
        flex-direction: column;
        row-gap: 10px;
        max-height: 166px;
        margin-right: -12px;
        padding-right: 12px;
        overflow-y: auto;
        .file {
          display: flex;
          justify-content: space-between;
          align-items: center;
          border: 1px solid var(--neutral-200);
          border-radius: 8px;
          height: 32px;
          padding: 0 10px;
          .name {
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
          }
        }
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

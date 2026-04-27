<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, reactive, watch } from "vue";
import { Icon } from "@iconify/vue";
import { useDialogStore } from "../stores/dialog";
import { formatDateToMinute, getTimeAgo } from "../composable/date";
import type { manageFile } from "../types/manage";
const dialogStore = useDialogStore();

const props = withDefaults(
  defineProps<{
    title: string;
    file: manageFile[];
    updateAt: string;
  }>(),
  {},
);

const emits = defineEmits<{
  (e: "remove", elements: manageFile): void;
}>();

const listExpand = ref<boolean>(true);

const fileListRef = ref<HTMLElement | null>(null);

const fileScrollPosition = ref<number>(0);

const updateAtFormat = ref<string>(getTimeAgo(props.updateAt));

const customScrollbar = reactive({
  isDragging: false,
  startY: 0,
  startScrollTop: 0,
  onMouseDown: (e: MouseEvent) => {
    customScrollbar.isDragging = true;
    customScrollbar.startY = e.clientY;
    customScrollbar.startScrollTop = fileListRef.value?.scrollTop || 0;

    document.addEventListener("mousemove", customScrollbar.onMouseMove);
    document.addEventListener("mouseup", customScrollbar.onMouseUp);
  },
  onMouseMove: (e: MouseEvent) => {
    if (!customScrollbar.isDragging || !fileListRef.value) return;
    const deltaY = e.clientY - customScrollbar.startY;
    const container = fileListRef.value;
    const scrollRatio = container.scrollHeight / container.clientHeight;
    container.scrollTop = customScrollbar.startScrollTop + deltaY * scrollRatio;
  },
  onMouseUp: () => {
    customScrollbar.isDragging = false;

    document.removeEventListener("mousemove", customScrollbar.onMouseMove);
    document.removeEventListener("mouseup", customScrollbar.onMouseUp);
  },
});

const toggleListExpand = () => {
  listExpand.value = !listExpand.value;
};

const handleUpload = () => {
  dialogStore.openModal("uploadFile", {
    title: "上傳文獻",
    detail: "支援批次上傳 PDF 檔案，系統將自動解析並生成表格",
    target: "",
  });
};

const deleteFile = (element: manageFile) => {
  emits("remove", element);
};

const last = ref<number>(0);

const handleScroll = () => {
  if (!fileListRef.value) return;
  const pathL = props.file.length * 64 - 508;
  const current = fileListRef.value.scrollTop;
  if (current / pathL <= 1) {
    fileScrollPosition.value = (current * current) / pathL;
  } else {
    fileListRef.value.scrollTop = fileScrollPosition.value;
  }

  last.value = current;
};

watch(
  () => props.updateAt,
  (newVal) => {
    updateAtFormat.value = getTimeAgo(newVal);
  },
);

onMounted(() => {
  fileListRef.value?.addEventListener("scroll", handleScroll);
});
onBeforeUnmount(() => {
  fileListRef.value?.removeEventListener("scroll", handleScroll);
});
</script>
<template>
  <div class="table-file-list" :class="{ expand: !listExpand }">
    <div class="header">
      <div class="title">
        <button type="button" @click="toggleListExpand">
          <Icon
            class="expand-icon"
            :class="{ expand: !listExpand }"
            icon="mingcute:up-line"
            width="20"
            height="20"
          />
        </button>
        <div>{{ title }}</div>
        <div
          class="flex align-center gap-x-7 color-w-3 font-14"
          v-if="updateAt"
        >
          <div class="spot-w"></div>
          狀態更新於{{ getTimeAgo(updateAt) }}
        </div>
      </div>
      <div class="action">
        <button class="btn-primary bg-n-5" type="button" @click="handleUpload">
          <Icon icon="material-symbols:upload-rounded" width="20" height="20" />
          <div>上傳</div>
        </button>
      </div>
    </div>
    <ul class="file-list" ref="fileListRef">
      <div
        class="custom-scrollbar-track"
        :style="{
          marginTop: `${fileScrollPosition}px`,
        }"
        v-if="file.length > 8"
      >
        <div
          class="scrollbar"
          :style="{
            height: (508 * 100) / 64 / file.length + '%',
            transform: `translateY(${fileScrollPosition}px)`,
          }"
          @mousedown="customScrollbar.onMouseDown"
        ></div>
      </div>
      <li class="file-elements" v-for="elements in file">
        <div class="flex gap-x-12">
          <Icon
            icon="material-symbols:lab-profile-outline-rounded"
            width="20"
            height="20"
          />
          <div>
            <div class="color-n-5">{{ elements.filename }}</div>
            <div class="color-n-3">
              {{ formatDateToMinute(elements.created_at) }}
            </div>
          </div>
        </div>
        <div class="flex align-center gap-x-4">
          <div
            class="flex align-center gap-x-4"
            :style="{
              color:
                elements.status === '已生成'
                  ? 'var(--success-300)'
                  : elements.status === '失敗'
                    ? 'var(--danger-300)'
                    : 'var(--warning-300)',
            }"
          >
            <Icon
              :icon="
                elements.status === '已生成' || elements.status === '可生成'
                  ? 'material-symbols:check-rounded'
                  : elements.status === '失敗'
                    ? 'material-symbols:close-rounded'
                    : 'mingcute:time-line'
              "
              width="20"
              height="20"
            />
            <div>
              {{ elements.status }}
            </div>
          </div>
          <button class="btn-icon" type="button" v-if="false">
            <Icon
              icon="material-symbols:restart-alt-rounded"
              width="20"
              height="20"
            />
          </button>
          <button
            class="btn-icon delete-icon"
            type="button"
            @click="deleteFile(elements)"
            :disabled="
              elements.status !== '已生成' && elements.status !== '失敗'
            "
          >
            <Icon class="icon" icon="mi:delete" width="20" height="20" />
          </button>
        </div>
      </li>
    </ul>
  </div>
</template>
<style lang="scss" scoped>
.table-file-list {
  border-radius: 8px;
  background: var(--neutral-100);
  border: 1px solid var(--neutral-200);
  max-height: 600px;
  overflow: hidden;
  transition: max-height 0.3s ease;
  /* 客製化滾動軸 start */
  ::-webkit-scrollbar {
    width: 0px;
    height: 0px;
  }

  /* 客製化滾動軸 end */
  &.expand {
    max-height: 56px;
  }
  .header {
    padding: 8px 12px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    .title {
      display: flex;
      column-gap: 12px;
      align-items: center;
      .expand-icon {
        transition: rotate 0.3s ease;
        &.expand {
          rotate: 180deg;
        }
      }
    }
    .spot-w {
      width: 10px;
      height: 10px;
      border-radius: 50%;
      background: var(--warning-300);
    }
    .action {
      display: flex;
      column-gap: 12px;
      .btn-primary {
        &:hover {
          background: var(--neutral-400);
        }
      }
    }
  }
  .file-list {
    position: relative;
    max-height: 512px;
    overflow-y: auto;
    .custom-scrollbar-track {
      position: absolute;
      z-index: 1;
      right: 2px;
      top: 2px;
      width: 8px;
      height: 508px;
      .scrollbar {
        position: relative;
        border-radius: 999px;
        opacity: 0.8;
        width: 100%;
        background: var(--neutral-200);
        cursor: pointer;
      }
    }
    .file-elements {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 0px 12px;
      box-sizing: border-box;
      background: var(--neutral-000);
      height: 64px;
      user-select: none;
      border-top: 1px solid var(--neutral-200);

      &:last-child {
        border-radius: 0 0 8px 8px;
      }

      .delete-icon {
        &::before {
          content: "";
          position: absolute;
          z-index: 0;
          width: 28px;
          height: 28px;
          border-radius: 50%;
          background: var(--neutral-200);
          scale: 0;
          transition: scale 0.3s;
        }
        &:hover {
          &:not(&:disabled)::before {
            scale: 1;
          }
        }
        .icon {
          position: relative;
          z-index: 1;
        }
      }
    }
  }
}
</style>

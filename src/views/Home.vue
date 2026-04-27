<script setup lang="ts">
import { Icon } from "@iconify/vue";
import { useTopicStore } from "../stores/topic";
import { useDialogStore } from "../stores/dialog";
import { onMounted } from "vue";

const topicStore = useTopicStore();
const dialogStore = useDialogStore();

const newTopic = () => {
  dialogStore.openModal("newTopic", {
    title: "新增Topic",
    detail: "",
    target: "",
  });
};

onMounted(() => {
  localStorage.removeItem("activeTarget");
  localStorage.removeItem("activeTopic");
});
</script>
<template>
  <div class="home">
    <div
      class="flex flex-d align-center gap-y-24"
      v-if="topicStore.list.length"
    >
      <Icon
        icon="mdi:folder-outline"
        width="60"
        height="60"
        color="var(--neutral-300)"
      />
      <div class="color-n-3">請於左側Topic列表選擇Topic</div>
    </div>
    <div class="flex flex-d align-center gap-y-24" v-else>
      <button class="inline-flex" type="button" @click="newTopic">
        <Icon
          icon="simple-line-icons:plus"
          width="60"
          height="60"
          color="var(--neutral-300)"
        />
      </button>
      <div class="color-n-3">按左上方「新增」按鈕建立Topic</div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.home {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  row-gap: 24px;
  height: calc(100% - 80px);
}
</style>

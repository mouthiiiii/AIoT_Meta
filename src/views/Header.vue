<script setup lang="ts">
import { Icon } from "@iconify/vue";
import { useAuthStore } from "../stores/auth";
import { useRouter } from "vue-router";
import { useTopicStore } from "../stores/topic";
import { useManageStore } from "../stores/manage";
import { useSidebarStore } from "../stores/sidebar";
import { useDialogStore } from "../stores/dialog";

const router = useRouter();
const authStore = useAuthStore();
const topicStore = useTopicStore();
const manageStore = useManageStore();
const sidebarStore = useSidebarStore();
const dialogStore = useDialogStore();

const logout = () => {
  dialogStore.openModal(
    "logout",
    {
      title: "確定要登出嗎？",
      detail: "admin",
      target: "",
    },
    () => {
      authStore.setLoggedIn(false);
      localStorage.clear();
      topicStore.reset();
      manageStore.reset();
      dialogStore.closeModal("logout");
      router.push("/login");
    },
  );
  // to do: 串接登入者訊息
};
</script>
<template>
  <div class="header">
    <div class="logo">
      <button
        class="btn-icon"
        type="button"
        @click="sidebarStore.toggleOpen"
        v-if="!sidebarStore.open"
      >
        <Icon
          icon="material-symbols:dehaze-rounded"
          width="24"
          height="24"
          color="var(--netural-400)"
        />
      </button>
      <div>Meta Logo</div>
    </div>
    <button class="btn-secondary" type="button" @click="logout">
      <Icon icon="material-symbols:logout-rounded" width="20" height="20" />
      <div>登出</div>
    </button>
  </div>
</template>
<style lang="scss" scoped>
.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  column-gap: 20px;
  width: 100%;
  height: 80px;
  padding: 0 20px;
  box-sizing: border-box;
  border-bottom: 1px solid var(--neutral-200);
  .logo {
    display: flex;
    align-items: center;
    column-gap: 10px;
    font-size: 20px;
    font-weight: 700;
    color: var(--neutral-500);
    .btn-icon {
      width: 0;
      animation: widthIn 0.3s forwards;
      animation-delay: 0.3s;
      @keyframes widthIn {
        0% {
          width: 0;
        }
        100% {
          width: 28px;
        }
      }
    }
  }
}
</style>

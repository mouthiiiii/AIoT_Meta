<script lang="ts" setup>
import type { Component } from "vue";
import DeleteConfirm from "../components/dialog/DeleteConfirm.vue";
import UploadFile from "../components/dialog/UploadFile.vue";
import NewTopic from "../components/dialog/NewTopic.vue";
import NewIntervention from "../components/dialog/NewIntervention.vue";
import NewOutcome from "../components/dialog/NewOutcome.vue";
import Regenerate from "../components/dialog/Regenerate.vue";
import DomainFlow from "../components/dialog/DomainFlow.vue";
import Logout from "../components/dialog/Logout.vue";
const dialogs: Component[] = [
  DeleteConfirm,
  UploadFile,
  NewTopic,
  NewIntervention,
  NewOutcome,
  Regenerate,
  DomainFlow,
  Logout,
];
</script>
<template>
  <div class="dialog">
    <component
      class="dialog-modal"
      v-for="(modal, index) in dialogs"
      :is="modal"
      :key="index"
      :style="{ zIndex: 1000 + index }"
    ></component>
  </div>
</template>
<style lang="scss" scoped>
.dialog-modal {
  position: absolute;
  top: 0;
  z-index: 1000;
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 100%;

  &::before {
    content: "";
    position: absolute;
    z-index: 9;
    top: 0;
    left: 0;
    width: 100vw;
    height: 100vh;
    background-color: #00000040;
  }
  :deep(.card) {
    opacity: 0;
    scale: 0.9;
    animation: largeIn 0.3s forwards;
  }
  @keyframes largeIn {
    0% {
      opacity: 0;
      scale: 0.9;
    }
    100% {
      opacity: 1;
      scale: 1;
    }
  }
}
</style>

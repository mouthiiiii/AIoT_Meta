<script lang="ts" setup>
import { onMounted } from "vue";
import LoginCard from "../components/LoginCard.vue";
import { useTopicStore } from "../stores/topic";
import { useManageStore } from "../stores/manage";
const topicStore = useTopicStore();
const manageStore = useManageStore();
onMounted(() => {
  topicStore.reset();
  manageStore.reset();
});
</script>
<template>
  <div class="login">
    <LoginCard />
  </div>
</template>
<style lang="scss" scoped>
.login {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--neutral-100);
}
</style>

<script setup lang="ts">
import TopicList from "../views/TopicList.vue";
import Header from "../views/Header.vue";
</script>

<template>
  <div class="app">
    <TopicList />
    <div>
      <Header />
      <router-view />
    </div>
  </div>
</template>

<style scoped>
.app {
  display: grid;
  grid-template-columns: auto 1fr;
}
</style>

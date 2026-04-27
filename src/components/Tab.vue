<script lang="ts" setup>
import { nextTick, reactive, ref, watch } from "vue";
import { Icon } from "@iconify/vue";
const props = withDefaults(
  defineProps<{
    list: {
      icon?: string;
      text: string;
    }[];
    defaultItem?: number;
  }>(),
  {
    list: () => [
      {
        icon: "",
        text: "Tab",
      },
    ],
    defaultItem: 0,
  },
);

const emits = defineEmits<{
  (e: "change", value: { element: string; index: number }): void;
}>();

const elementActive = ref<number>(props.defaultItem | 0);

const elementsRefs = ref<HTMLBodyElement[]>([]);

const elementsBgStyle = reactive<Record<string, number>>({
  x: 0,
  width: 0,
});

const handleTabChange = (element: string, index: number) => {
  emits("change", { element, index });
};

watch(
  elementActive,
  async (newVal) => {
    await nextTick();
    const initEl = elementsRefs.value[0];
    const el = elementsRefs.value[newVal];
    if (el && initEl) {
      const initRect = initEl.getBoundingClientRect();
      const rect = el.getBoundingClientRect();
      elementsBgStyle.x = rect.x - initRect.x;
      elementsBgStyle.width = rect.width;
    }
  },
  { immediate: true },
);

watch(
  () => props.defaultItem,
  (newVal) => {
    elementActive.value = newVal;
  },
);
</script>
<template>
  <div class="tab">
    <ul class="tab-wrapper">
      <div
        class="element-bg"
        :style="{
          left: 'calc(' + elementsBgStyle.x + 'px + var(--padding))',
          width: elementsBgStyle.width + 'px',
        }"
      ></div>
      <li
        :class="{ active: index === elementActive }"
        v-for="(elements, index) in list"
        ref="elementsRefs"
      >
        <button type="button" @click="handleTabChange(elements.text, index)">
          <Icon
            :icon="elements.icon"
            width="20"
            height="20"
            v-if="elements.icon"
          />
          <div>{{ elements.text }}</div>
        </button>
      </li>
    </ul>
  </div>
</template>
<style lang="scss" scoped>
.tab {
  width: fit-content;
  height: fit-content;
  border: 1px solid var(--neutral-200);
  border-radius: var(--pill);
  background: var(--neutral-000);
  .tab-wrapper {
    --padding: 4px;
    position: relative;
    display: flex;
    padding: var(--padding);
    box-sizing: border-box;
    .element-bg {
      position: absolute;
      left: var(--padding);
      z-index: 0;
      width: 60px;
      height: 40px;
      background: var(--primary-500);
      border-radius: var(--radius-pill);
      transition: left 0.3s;
    }
    li {
      position: relative;
      z-index: 1;
      border-radius: var(--radius-pill);
      min-width: 60px;
      height: 40px;
      color: var(--neutral-500);

      &.active {
        color: var(--neutral-000);
      }
      button {
        display: flex;
        justify-content: center;
        align-items: center;
        width: 100%;
        height: 100%;
        font-family: var(--family-main);
        font-size: 16px;
        font-weight: var(--weight-normal);
        column-gap: 8px;
        line-height: 20px;
        color: inherit;
        transition: color 0.3s;
        padding: 0 24.5px;
        box-sizing: border-box;
      }
    }
  }
}
</style>

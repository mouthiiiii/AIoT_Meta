<script lang="ts" setup>
import { Icon } from "@iconify/vue";
withDefaults(
  defineProps<{
    name: string;
    disabledname?: string;
    disabled?: boolean;
  }>(),
  {
    name: "button",
  },
);

const emits = defineEmits(["click"]);

const click = () => {
  emits("click");
};
</script>
<template>
  <button
    class="btn-animation"
    type="button"
    @click="click"
    :disabled="disabled"
  >
    <div class="icon">
      <Icon
        icon="material-symbols:restart-alt-rounded"
        width="20"
        height="20"
        :color="disabled ? 'var(--neutral-200)' : 'var(--primary-500)'"
      />
    </div>
    <div class="disabledname" v-if="disabled">
      {{ disabledname }}
      <div class="dot-wrapper">
        <div class="dot">.</div>
        <div class="dot">.</div>
        <div class="dot">.</div>
      </div>
    </div>
    <div class="position-r z-1" v-else>{{ name }}</div>
  </button>
</template>
<style lang="scss" scoped>
.btn-animation {
  position: relative;
  padding: 0 10px;
  height: 24px;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  column-gap: 4px;
  border-radius: 100px;
  color: var(--primary-500);
  border-radius: 100px;
  &::before {
    content: "";
    position: absolute;
    z-index: 0;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: var(--primary-100);
    border-radius: 100px;
    transition: width 0.3s ease;
  }

  .icon {
    position: relative;
    width: 20px;
    height: 20px;
  }
  &:hover {
    .icon {
      animation: rotate 1s infinite;
    }
  }

  &:disabled {
    color: var(--neutral-200);
    background: transparent;
    &::before {
      width: 0;
    }
    .icon {
      animation: none;
    }
  }
  .disabledname {
    display: flex;
    .dot-wrapper {
      display: flex;
      .dot {
        animation: jump 2s infinite;
        @for $i from 1 through 3 {
          &:nth-of-type(#{$i}) {
            animation-delay: $i * 0.1s;
          }
        }
        @keyframes jump {
          0%,
          40% {
            transform: translateY(0px);
          }
          20% {
            transform: translateY(-8px);
          }
        }
      }
    }
  }
  @keyframes rotate {
    0% {
      rotate: 0;
    }
    100% {
      rotate: -360deg;
    }
  }
}
</style>

<script lang="ts" setup>
import { Icon } from "@iconify/vue";
import imgStart from "../assets/animation-material/start.svg";
import imgStartHol from "../assets/animation-material/start-hollow.svg";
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
    <div class="icon-disabled" v-if="disabled">
      <Icon
        icon="mingcute:ai-line"
        width="20"
        height="20"
        color="var(--neutral-200)"
      />
    </div>
    <div class="icon" v-else>
      <img class="start-hol" :src="imgStartHol" alt="" />
      <img class="start" :src="imgStart" alt="" />
    </div>
    <div class="disabledname" v-if="disabled">
      {{ disabledname }}
      <div class="dot-wrapper">
        <div class="dot">.</div>
        <div class="dot">.</div>
        <div class="dot">.</div>
      </div>
    </div>
    <div v-else>{{ name }}</div>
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
  background: var(--primary-100);
  border-radius: 100px;

  .icon-disabled {
    width: 20px;
    height: 20px;
  }
  .icon {
    position: relative;
    width: 20px;
    height: 20px;
    .start-hol {
      position: absolute;
      left: 1.5px;
      bottom: 1.5px;
    }
    .start {
      position: absolute;
      top: 1.5px;
      right: 1.5px;
      animation-delay: 0.1s;
    }
  }
  &:hover {
    .icon {
      .start-hol {
        animation: blinking 0.7s infinite;
      }
      .start {
        animation: blinking 0.7s infinite;
      }
    }
  }
  &:disabled {
    color: var(--neutral-200);
    background: transparent;
    &::before {
      width: 0;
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
  @keyframes blinking {
    0%,
    100% {
      scale: 1;
    }
    50% {
      scale: 0;
    }
  }
}
</style>

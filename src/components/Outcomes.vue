<script lang="ts" setup>
import { ref } from "vue";
import { Icon } from "@iconify/vue";

const props = withDefaults(
  defineProps<{
    data: Record<string, any>;
    author: string[];
  }>(),
  {},
);

const emits = defineEmits(["change", "remove"]);

const expand = ref<boolean>(false);

const tableKey: string[] = ["Mean", "SD/SE", "Total"];

const toggleExpand = () => {
  expand.value = !expand.value;
};

const remove = (data: any) => {
  emits("remove", data);
};

const handleValueChange = (
  val: string,
  target: "exp" | "control",
  key: "mean" | "sd_se" | "total",
  index: number,
) => {
  emits("change", { val, target, key, index });
};
</script>
<template>
  <div class="outcomes">
    <div class="header">
      <button class="name" type="button" @click="toggleExpand">
        <div class="btn-icon" :class="{ rotate: !expand }">
          <Icon
            icon="mingcute:up-line"
            width="20"
            height="20"
            color="var(--neutral-500)"
          />
        </div>
        {{ data.outcome_name }}
      </button>
      <button class="btn-icon" type="button" @click="remove(data)">
        <Icon
          icon="mi:delete"
          width="20"
          height="20"
          color="var(--neutral-400)"
        />
      </button>
    </div>
    <div class="main" v-if="expand">
      <ul class="title">
        <li class="title-head"></li>
        <li class="title-items title-name">Study of subgroup</li>
        <li class="title-items" v-for="items in author">{{ items }}</li>
      </ul>
      <div class="table">
        <div class="table-name">Exp: {{ data.exp_name }}</div>
        <div class="table-head" v-for="items in tableKey">{{ items }}</div>
        <ul class="table-items" v-for="(elements, index) in data.exp">
          <li class="items">
            <textarea
              :value="elements.mean"
              @input="
                handleValueChange(
                  ($event.target as HTMLTextAreaElement).value,
                  'exp',
                  'mean',
                  index as number,
                )
              "
            ></textarea>
          </li>
          <li class="items">
            <textarea
              :value="elements.sd_se"
              @input="
                handleValueChange(
                  ($event.target as HTMLTextAreaElement).value,
                  'exp',
                  'sd_se',
                  index as number,
                )
              "
            ></textarea>
          </li>
          <li class="items">
            <textarea
              :value="elements.total"
              @input="
                handleValueChange(
                  ($event.target as HTMLTextAreaElement).value,
                  'exp',
                  'total',
                  index as number,
                )
              "
            ></textarea>
          </li>
        </ul>
      </div>
      <div class="table">
        <div class="table-name">Control: {{ data.ctrl_name }}</div>
        <div class="table-head" v-for="items in tableKey">{{ items }}</div>
        <ul class="table-items" v-for="(elements, index) in data.control">
          <li class="items">
            <textarea
              :value="elements.mean"
              @input="
                handleValueChange(
                  ($event.target as HTMLTextAreaElement).value,
                  'control',
                  'mean',
                  index as number,
                )
              "
            ></textarea>
          </li>
          <li class="items">
            <textarea
              :value="elements.sd_se"
              @input="
                handleValueChange(
                  ($event.target as HTMLTextAreaElement).value,
                  'control',
                  'sd_se',
                  index as number,
                )
              "
            ></textarea>
          </li>
          <li class="items">
            <textarea
              :value="elements.total"
              @input="
                handleValueChange(
                  ($event.target as HTMLTextAreaElement).value,
                  'control',
                  'total',
                  index as number,
                )
              "
            ></textarea>
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>
<style lang="scss" scoped>
.outcomes {
  border-radius: 8px;
  border: 1px solid var(--neutral-200);
  background: var(--neutral-100);
  overflow: hidden;
  .header {
    display: grid;
    grid-template-columns: 1fr 28px;
    align-items: center;
    column-gap: 10px;
    padding: 0 12px;
    height: 44px;
    .name {
      display: flex;
      align-items: center;
      column-gap: 10px;
      .btn-icon {
        transition: rotate 0.3s;
        &.rotate {
          rotate: 180deg;
        }
      }
    }
  }
  .main {
    background: #fff;
    padding: 30px;
    box-sizing: border-box;
    display: grid;
    grid-template-columns: 194px 1fr 1fr;
    column-gap: 10px;
    border-top: 1px solid var(--neutral-200);

    .title {
      display: grid;
      row-gap: 10px;
      height: fit-content;
      .title-head {
        height: 32px;
      }
      .title-items {
        height: 61px;
        display: flex;
        justify-content: center;
        align-items: center;
        text-align: center;
        &.title-name {
          height: 36px;
        }
      }
    }
    .table {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      row-gap: 10px;
      height: fit-content;
      .table-name {
        grid-column: 3 span;
        background: var(--primary-100);
        border-radius: 8px;
        display: flex;
        justify-content: center;
        align-items: center;
        height: 32px;
      }
      .table-head {
        height: 36px;
        display: flex;
        justify-content: center;
        align-items: center;
      }
      .table-items {
        grid-column: 3 span;
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        column-gap: 10px;
        .items {
          border-radius: 8px;
          background: var(--neutral-100);
          padding: 4px 12px;
          box-sizing: border-box;
          border: 1px solid transparent;
          &:focus-within {
            border: 1px solid var(--primary-500);
          }
          textarea {
            background: transparent;
            width: 100%;
            height: 48px;
            padding: 0;
            font-family: Noto Sans TC;
            font-size: 16px;
            font-weight: 400;
            color: var(--neutral-500);
            border: none;
            resize: none;
            outline: none;
          }
        }
      }
    }
  }
}
</style>

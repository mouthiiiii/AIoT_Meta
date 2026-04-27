<script setup lang="ts">
import { ref } from "vue";
import { Icon } from "@iconify/vue";
import type { Table } from "../types/topic";

withDefaults(
  defineProps<{
    data: Table;
  }>(),
  {},
);

const tableExpand = ref<boolean>(false);

const toggleExpand = () => {
  tableExpand.value = !tableExpand.value;
};
</script>
<template>
  <div class="basic-info">
    <div class="header">
      <button
        class="btn-icon"
        :class="{ rotate: tableExpand }"
        type="button"
        @click="toggleExpand"
      >
        <Icon
          icon="mingcute:up-line"
          width="20"
          height="20"
          color="var(--neutral-500)"
        />
      </button>
      <div>Basic Information</div>
    </div>
    <table>
      <colgroup>
        <col style="width: 52px" />
        <col style="width: auto" />
        <col style="width: auto" />
        <col style="width: auto" />
        <col style="width: auto" />
        <col style="width: auto" />
        <col style="width: auto" />
      </colgroup>
      <thead>
        <tr>
          <th>NO.</th>
          <th v-for="items in data.head">{{ items }}</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(elements, index) in data.body">
          <td>{{ index + 1 }}</td>
          <td v-for="items in elements">{{ items }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
<style scoped lang="scss">
.basic-info {
  display: flex;
  flex-direction: column;
  row-gap: 20px;
  .header {
    display: flex;
    align-items: center;
    column-gap: 10px;
    .btn-icon {
      transition: rotate 0.3s;
      rotate: 0deg;
      &.rotate {
        rotate: 180deg;
      }
    }
  }
  table {
    width: 100%;
    border-collapse: separate;
    table-layout: fixed;
    border-spacing: 10px;
    thead {
      tr {
        height: 56px;
        th {
          text-align: center;
          font-weight: 400;
          font-size: 16px;
        }
      }
    }
    tbody {
      tr {
        height: 56px;
        td {
          border-radius: 8px;
          &:not(:first-of-type) {
            padding: 4px 12px;
            background: var(--neutral-100);
          }
        }
      }
    }
  }
}
</style>

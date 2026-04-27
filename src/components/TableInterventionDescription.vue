<script setup lang="ts">
import { computed, ref, watch } from "vue";
import { Icon } from "@iconify/vue";
import type { Table } from "../types/topic";

const props = withDefaults(
  defineProps<{
    data: Table;
  }>(),
  {},
);

const tableExpand = ref<boolean>(false);

const activePage = ref<number>(1);

const amountPage = computed<number>(() => {
  return Math.floor(props.data.head.length / 6) + 10;
});

const toggleExpand = () => {
  tableExpand.value = !tableExpand.value;
};

const handlePage = (num: number) => {
  activePage.value += num;
};

const handleVal = () => {};

watch(activePage, (newVal, oldVal) => {
  if (newVal < 1 || newVal > amountPage.value) {
    activePage.value = oldVal;
  }
});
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
      <div>Intervention Description</div>
    </div>
    <div class="main">
      <ul class="row-title">
        <li class="row-title-vals">Author (year), country</li>
        <li class="row-title-vals" v-for="_ in data.body">Casman (2022)</li>
      </ul>
      <table>
        <colgroup>
          <col style="width: auto" />
          <col style="width: auto" />
          <col style="width: auto" />
          <col style="width: auto" />
          <col style="width: auto" />
          <col style="width: auto" />
        </colgroup>
        <thead>
          <tr>
            <th v-for="items in data.head">{{ items }}</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="elements in data.body">
            <td v-for="items in elements">
              <textarea @change="handleVal"></textarea>
              {{ items }}
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <div class="pagination" v-if="amountPage > 0">
      <button type="button" @click="handlePage(-1)">
        <Icon
          icon="material-symbols:arrow-back-ios-new-rounded"
          width="20"
          height="20"
          color="var(--neutral-400)"
        />
      </button>
      <div>
        第
        <input class="input-area" type="number" v-model="activePage" />
        /{{ amountPage }}頁
      </div>
      <button type="button" @click="handlePage(+1)">
        <Icon
          icon="material-symbols:arrow-forward-ios-rounded"
          width="20"
          height="20"
          color="var(--neutral-400)"
        />
      </button>
    </div>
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
  .main {
    display: grid;
    grid-template-columns: 160px 1fr;
    column-gap: 10px;
    .row-title {
      padding: 10px;
      display: flex;
      flex-direction: column;
      row-gap: 10px;
      .row-title-vals {
        display: flex;
        align-items: center;
        height: 56px;
        &:first-of-type {
          text-align: center;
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
            padding: 4px 12px;
            background: var(--neutral-100);
          }
        }
      }
    }
  }
  .pagination {
    display: flex;
    justify-content: center;
    column-gap: 20px;
    .input-area {
      width: 45px;
      box-sizing: border-box;
      padding: 8px 10px;
      border-radius: 8px;
      border: 1px solid var(--neutral-200);
      background: var(--neutral-100);
      font-size: 16px;
      font-weight: 400;
      text-align: center;
    }
  }
}
</style>

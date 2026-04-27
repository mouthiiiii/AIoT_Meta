<script setup lang="ts">
import { computed, onMounted, reactive } from "vue";
import TipsWrapper from "../../components/TipsWrapper.vue";
import { useTopicStore } from "../../stores/topic";
import { useResult2Store } from "../../stores/result2";
import { useDialogStore } from "../../stores/dialog";
import { useToastStore } from "../../stores/toast";
import { Icon } from "@iconify/vue";
import Outcomes from "../../components/Outcomes.vue";
import type { Outcome } from "../../types/topic";
import { onBeforeRouteLeave } from "vue-router";

const topicStore = useTopicStore();
const resultStore = useResult2Store();
const dialogStore = useDialogStore();
const toastStore = useToastStore();

const table2_1 = reactive({
  expand: true,
  activePage: 1,
  perPageItem: 4,
  data: computed(() => {
    const head = [
      resultStore.data.table.head[0],
      resultStore.data.table.head[1],
    ];
    for (
      let i = 2 + (table2_1.activePage - 1) * table2_1.perPageItem;
      i < 6 + (table2_1.activePage - 1) * table2_1.perPageItem;
      i++
    ) {
      head.push(resultStore.data.table.head[i] ?? "readonly");
    }

    const body = resultStore.data.table.body.map((e) => {
      const obj: Record<string, any>[] = [];
      for (let i = 0; i < head.length; i++) {
        const key = head[i] as string;
        obj[i] = {
          key: key,
          val: e[key] ?? "readonly",
        };
      }
      console.log(obj);
      return obj;
    });
    return { head, body };
  }),
  totalPage: computed<number>(() => {
    const total: number = table2_1.perPageItem;
    return Math.ceil((resultStore.data.table.head.length - 2) / total);
  }),
  handlePage: (num: number) => {
    if (table2_1.activePage === 1 && num === -1) return;
    if (table2_1.activePage === table2_1.totalPage && num === 1) return;
    table2_1.activePage += num;
  },
  toggleExpand: () => {
    table2_1.expand = !table2_1.expand;
  },
  handleValueChange: (value: string, index: number, key: string) => {
    resultStore.setTableData(index, key, value);
  },
});

const outcomeAbstract = reactive({
  expand: true,
  activePage: 1,
  perPageItem: 4,
  data: computed(() => {
    const head = [
      resultStore.data.outcome_abstract.head[0],
      resultStore.data.outcome_abstract.head[1],
    ];
    for (
      let i =
        2 + (outcomeAbstract.activePage - 1) * outcomeAbstract.perPageItem;
      i < 6 + (outcomeAbstract.activePage - 1) * outcomeAbstract.perPageItem;
      i++
    ) {
      head.push(resultStore.data.outcome_abstract.head[i] ?? "readonly");
    }

    const body = resultStore.data.outcome_abstract.body.map((e) => {
      const obj: Record<string, any>[] = [];
      for (let i = 0; i < head.length; i++) {
        const key = head[i] as string;
        obj[i] = {
          key: key,
          val: e[key] ?? "readonly",
        };
      }
      console.log(obj);
      return obj;
    });
    return { head, body };
  }),
  totalPage: computed<number>(() => {
    const total: number = outcomeAbstract.perPageItem;
    return Math.ceil(
      (resultStore.data.outcome_abstract.head.length - 2) / total,
    );
  }),
  handlePage: (num: number) => {
    if (outcomeAbstract.activePage === 1 && num === -1) return;
    if (outcomeAbstract.activePage === outcomeAbstract.totalPage && num === 1)
      return;
    outcomeAbstract.activePage += num;
  },
  toggleExpand: () => {
    outcomeAbstract.expand = !outcomeAbstract.expand;
  },
  handleValueChange: (value: string, index: number, key: string) => {
    resultStore.setOutcomeAbstractData(index, key, value);
  },
});

const outcomes = reactive({
  expand: true,
  data: computed(() => {
    return resultStore.data.outcomes;
  }),
  toggleExpand: () => {
    outcomes.expand = !outcomes.expand;
  },
  emitsChange: (
    params: {
      val: string;
      target: "exp" | "control";
      key: "mean" | "sd_se" | "total";
      index: number;
    },
    i: number,
  ) => {
    resultStore.setOutcomesData(params, i);
  },
  emitsRemove: (e: Outcome) => {
    dialogStore.openModal(
      "deleteConfirm",
      {
        title: "確定要刪除此Outcome嗎？",
        detail: "刪除此Outcome也會刪除對應的Com_Out表",
        target: e.outcome_name,
      },
      () => {
        topicStore.apiDeleteTopicsOutcomes(
          e.outcome_name,
          (outcome: string, res?: any) => {
            toastStore.add({
              type: "success",
              message: `已成功刪除 Outcome：${outcome}`,
              life: 10,
            });
            dialogStore.closeModal("deleteConfirm");
            console.log(res);
            if (res) {
              resultStore.updateData(res);
            }
          },
          () => {
            toastStore.add({
              type: "error",
              message: `上傳異常，請重新嘗試`,
              life: 10,
            });
            dialogStore.closeModal("deleteConfirm");
          },
          true,
        );
      },
    );
  },
});

const submit = () => {
  resultStore.save(
    topicStore.active.topic_id,
    () => {
      toastStore.add({
        type: "success",
        message: `儲存成功`,
        life: 10,
      });
    },
    () => {
      toastStore.add({
        type: "error",
        message: `儲存失敗`,
        life: 10,
      });
    },
  );
};

onMounted(() => {
  resultStore.apiGetTopicsResultsTable2(topicStore.active.topic_id);
});

onBeforeRouteLeave((_to, _from, next) => {
  console.log(resultStore.isChange);
  if (resultStore.isChange) {
    const answer = window.confirm("資料尚未儲存，確定要離開嗎?");
    if (answer) {
      next();
    } else {
      next(false);
    }
  } else {
    next();
  }
});
</script>
<template>
  <div class="table">
    <div class="data-wrapper">
      <div class="header">
        <div>
          <div class="font-h3 color-n-5">結果抽取</div>
          <div class="color-n-3">Outcome Extraction (Table 2)</div>
        </div>
        <div>
          <button class="btn-primary" type="button" @click="submit">
            <Icon
              icon="material-symbols:login-rounded"
              width="20"
              height="20"
              color="var(--neutral-000)"
            />
            <div>儲存</div>
          </button>
        </div>
      </div>
      <div class="main">
        <div
          class="table2_1"
          :style="{
            '---scopeHeight':
              table2_1.totalPage > 1
                ? 'calc(100% - 106px)'
                : 'calc(100% - 50px)',
            '---visible': table2_1.totalPage > 1 ? 'visible' : 'hidden',
          }"
        >
          <div class="table2_1-header">
            <button
              class="btn-icon"
              :class="{ rotate: !table2_1.expand }"
              type="button"
              @click="table2_1.toggleExpand"
            >
              <Icon
                icon="mingcute:up-line"
                width="20"
                height="20"
                color="var(--neutral-500)"
              />
            </button>
            <div class="font-h3">Table 2.1</div>
          </div>
          <div class="table2_1-table" v-if="table2_1.expand">
            <div class="table2_1-thead">
              <div class="table2_1-thead-cell">NO.</div>
              <div
                class="table2_1-thead-cell"
                :class="{ readonly: elements === 'readonly' }"
                v-for="elements in table2_1.data.head"
              >
                {{ elements === "readonly" ? "" : elements }}
              </div>
            </div>
            <div class="table2_1-body">
              <div class="row" v-for="(elements, index) in table2_1.data.body">
                <div class="table2_1-tbody-cell">{{ index + 1 }}</div>
                <div
                  class="table2_1-tbody-cell"
                  :class="{ readonly: items.val === 'readonly' }"
                  v-for="items in elements"
                >
                  <textarea
                    :value="items.val === 'readonly' ? '' : items.val"
                    v-auto-textarea
                    @input="
                      table2_1.handleValueChange(
                        ($event.target as HTMLTextAreaElement).value,
                        index,
                        items.key,
                      )
                    "
                    :readonly="items.val === 'readonly'"
                  ></textarea>
                </div>
              </div>
            </div>
          </div>
          <div class="pagination" v-if="table2_1.totalPage > 1">
            <button type="button" @click="table2_1.handlePage(-1)">
              <Icon
                icon="material-symbols:arrow-back-ios-new-rounded"
                width="20"
                height="20"
                color="var(--neutral-400)"
              />
            </button>
            <div>
              第
              <input
                class="input-area"
                type="number"
                v-model="table2_1.activePage"
              />
              /{{ table2_1.totalPage }}頁
            </div>
            <button type="button" @click="table2_1.handlePage(+1)">
              <Icon
                icon="material-symbols:arrow-forward-ios-rounded"
                width="20"
                height="20"
                color="var(--neutral-400)"
              />
            </button>
          </div>
        </div>

        <div
          class="table2_1"
          :style="{
            '---scopeHeight':
              outcomeAbstract.totalPage > 1
                ? 'calc(100% - 106px)'
                : 'calc(100% - 50px)',
            '---visible': outcomeAbstract.totalPage > 1 ? 'visible' : 'hidden',
          }"
        >
          <div class="table2_1-header">
            <button
              class="btn-icon"
              :class="{ rotate: !outcomeAbstract.expand }"
              type="button"
              @click="outcomeAbstract.toggleExpand"
            >
              <Icon
                icon="mingcute:up-line"
                width="20"
                height="20"
                color="var(--neutral-500)"
              />
            </button>
            <div class="font-h3">Outcome Abstract</div>
          </div>
          <div class="table2_1-table" v-if="outcomeAbstract.expand">
            <div class="table2_1-thead">
              <div class="table2_1-thead-cell">NO.</div>
              <div
                class="table2_1-thead-cell"
                :class="{ readonly: elements === 'readonly' }"
                v-for="elements in outcomeAbstract.data.head"
              >
                {{ elements === "readonly" ? "" : elements }}
              </div>
            </div>
            <div class="table2_1-body">
              <div
                class="row"
                v-for="(elements, index) in outcomeAbstract.data.body"
              >
                <div class="table2_1-tbody-cell">{{ index + 1 }}</div>
                <div
                  class="table2_1-tbody-cell"
                  :class="{ readonly: items.val === 'readonly' }"
                  v-for="items in elements"
                >
                  <textarea
                    :value="items.val === 'readonly' ? '' : items.val"
                    v-auto-textarea
                    @input="
                      outcomeAbstract.handleValueChange(
                        ($event.target as HTMLTextAreaElement).value,
                        index,
                        items.key,
                      )
                    "
                    :readonly="items.val === 'readonly'"
                  ></textarea>
                </div>
              </div>
            </div>
          </div>
          <div class="pagination" v-if="outcomeAbstract.totalPage > 1">
            <button type="button" @click="outcomeAbstract.handlePage(-1)">
              <Icon
                icon="material-symbols:arrow-back-ios-new-rounded"
                width="20"
                height="20"
                color="var(--neutral-400)"
              />
            </button>
            <div>
              第
              <input
                class="input-area"
                type="number"
                v-model="outcomeAbstract.activePage"
              />
              /{{ outcomeAbstract.totalPage }}頁
            </div>
            <button type="button" @click="outcomeAbstract.handlePage(+1)">
              <Icon
                icon="material-symbols:arrow-forward-ios-rounded"
                width="20"
                height="20"
                color="var(--neutral-400)"
              />
            </button>
          </div>
        </div>

        <div class="outcomes">
          <div class="outcomes-header">
            <button
              class="btn-icon"
              :class="{ rotate: !outcomes.expand }"
              type="button"
              @click="outcomes.toggleExpand"
            >
              <Icon
                icon="mingcute:up-line"
                width="20"
                height="20"
                color="var(--neutral-500)"
              />
            </button>
            <div class="font-h3">Outcomes</div>
          </div>
          <ul class="outcomes-list" v-if="outcomes.expand">
            <li
              class="outcomes-elements"
              v-for="(elements, index) in outcomes.data"
            >
              <Outcomes
                :data="elements"
                :author="
                  table2_1.data.body.map(
                    (e) => (e[0]?.val as string) + (e[1]?.val as string),
                  )
                "
                @change="outcomes.emitsChange($event, index)"
                @remove="outcomes.emitsRemove"
              />
            </li>
          </ul>
        </div>
      </div>
    </div>
    <TipsWrapper
      title="提示"
      describe="提示：點擊 Outcome 可以展開編輯詳細資訊。每個 Outcome 可以生成 Com_Out 比較表，包含組別比較、統計結果和效果量。"
    />
  </div>
</template>
<style lang="scss" scoped>
.table {
  display: flex;
  flex-direction: column;
  row-gap: 24px;
  .data-wrapper {
    box-sizing: border-box;
    padding: 20px;
    border-radius: 24px;
    border: 1px solid var(--neutral-200);
    display: flex;
    flex-direction: column;
    row-gap: 24px;
    .header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-family: Noto Sans TC;
      font-size: 16px;
    }
    .main {
      // max-height: calc(100vh - 506px);
      margin-right: -8px;
      padding-right: 8px;
      display: flex;
      flex-direction: column;
      row-gap: 20px;
      overflow-y: auto;
      .table2_1 {
        position: relative;
        display: flex;
        flex-direction: column;
        row-gap: 20px;
        &::before {
          content: "";
          position: absolute;
          top: 50px;
          left: calc(56px + (100% - 52px) / 3);
          height: var(---scopeHeight);
          border-right: 2px dashed var(--primary-500);
          visibility: var(---visible);
        }
        .table2_1-header {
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
        .table2_1-table {
          .table2_1-thead {
            display: grid;
            grid-template-columns: 52px repeat(6, 1fr);
            column-gap: 10px;
            .table2_1-thead-cell {
              display: flex;
              justify-content: center;
              align-items: center;
              text-align: center;
              background: var(--primary-100);
              border-radius: 8px;
              padding: 4px 12px;
              box-sizing: border-box;
              min-height: 56px;
              &.readonly {
                opacity: 0.5;
              }
            }
          }
          .table2_1-body {
            display: flex;
            flex-direction: column;
            row-gap: 10px;
            margin-top: 10px;

            .row {
              display: grid;
              grid-template-columns: 52px repeat(6, 1fr);
              column-gap: 10px;
              &:first-child {
                background: transparent;
              }
              .table2_1-tbody-cell {
                display: flex;
                justify-content: start;
                align-items: start;
                padding: 4px 12px;
                border-radius: 8px;
                box-sizing: border-box;
                border: 1px solid transparent;
                &:focus-within {
                  border: 1px solid var(--primary-500);
                }
                &.readonly {
                  opacity: 0.5;
                }
                &:not(:first-of-type) {
                  background: var(--neutral-100);
                }

                textarea {
                  width: 100%;
                  height: 100%;
                  background: transparent;
                  font-family: Noto Sans TC;
                  font-size: 16px;
                  font-weight: 400;
                  color: var(--neutral-500);

                  &::-webkit-scrollbar {
                    width: 3px;
                    height: 1px;
                  }
                }
              }
            }
          }
        }
        .pagination {
          position: relative;
          display: flex;
          justify-content: center;
          column-gap: 20px;
          margin-left: calc(42px + 100% / 3);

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
      .outcomes {
        .outcomes-header {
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
        .outcomes-list {
          display: flex;
          flex-direction: column;
          row-gap: 10px;
          margin-top: 24px;
        }
      }
    }
  }
}
</style>

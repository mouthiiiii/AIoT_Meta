<script setup lang="ts">
import { onMounted, computed, reactive, watch } from "vue";
import { Icon } from "@iconify/vue";
import { useResultStore } from "../../stores/result";
import { useTopicStore } from "../../stores/topic";
import { useToastStore } from "../../stores/toast";
import type { Table, InterventionDescription } from "../../types/topic";
import { onBeforeRouteLeave } from "vue-router";

const resultStore = useResultStore();
const topicStore = useTopicStore();
const toastStore = useToastStore();

const basicInfo = reactive({
  expand: true,
  data: computed(() => {
    return resultStore.data.basic_info;
  }),
  toggleExpand: () => {
    basicInfo.expand = !basicInfo.expand;
  },
  handleValueChange: (value: string, index: number, key: string) => {
    resultStore.setData("basic_info", index, key, value);
  },
});

const interventionDescription = reactive<InterventionDescription>({
  expand: true,
  activePage: 1,
  perPageItem: 3,
  data: computed(() => {
    const activePage = interventionDescription.activePage,
      perPageItem = interventionDescription.perPageItem,
      descriptions = resultStore.data.intervention_descriptions;

    let obj: Table = {
      head: [],
      body: [],
    };
    for (
      let i = (activePage - 1) * perPageItem;
      i < activePage * perPageItem;
      i++
    ) {
      if (!descriptions.head[i]) return obj;
      obj.head[i - (activePage - 1) * perPageItem] = descriptions.head[
        i
      ] as string;
      obj.body = descriptions.body;
    }
    console.log(obj.body);
    return obj;
  }),
  totalPage: computed<number>(() => {
    const total: number = interventionDescription.perPageItem;
    return Math.ceil(
      resultStore.data.intervention_descriptions.head.length / total,
    );
  }),
  handlePage: (num: number) => {
    interventionDescription.activePage += num;
  },
  toggleExpand: () => {
    interventionDescription.expand = !interventionDescription.expand;
  },
  handleValueChange: (value: string, index: number, key: string) => {
    resultStore.setData("intervention_descriptions", index, key, value);
  },
});

const authorData = computed(() => {
  return resultStore.data.authorYearCountry;
});

const handleAuthorChange = (value: string, index: number) => {
  console.log(value, index);
  resultStore.setAuthorYearCountry(index, value);
};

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
  topicStore.apiGetTopicsDetail();
  resultStore.apiGetTopicsResultsTable1(topicStore.active.topic_id);
});

watch(
  () => interventionDescription.activePage,
  (newVal, oldVal) => {
    if (newVal < 1 || newVal > interventionDescription.totalPage) {
      interventionDescription.activePage = oldVal;
    }
  },
);

onBeforeRouteLeave((_to, _from, next) => {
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
          <div class="font-h3 color-n-5">研究特徵</div>
          <div class="color-n-3">Study Characteristics (Table 1)</div>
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
        <div class="basic-info">
          <div class="basic-header">
            <button
              class="btn-icon"
              :class="{ rotate: !basicInfo.expand }"
              type="button"
              @click="basicInfo.toggleExpand"
            >
              <Icon
                icon="mingcute:up-line"
                width="20"
                height="20"
                color="var(--neutral-500)"
              />
            </button>
            <div class="font-h3">Basic Information</div>
          </div>
          <div class="basic-table" v-if="basicInfo.expand">
            <div class="basic-thead">
              <div class="basic-thead-cell">NO.</div>
              <div class="basic-thead-cell">Author (year), country</div>
              <div
                class="basic-thead-cell"
                v-for="items in basicInfo.data.head"
              >
                {{ items }}
              </div>
            </div>
            <div class="basic-body">
              <div class="row" v-for="(elements, index) in basicInfo.data.body">
                <div class="basic-tbody-cell">{{ index + 1 }}</div>
                <div class="basic-tbody-cell">
                  <textarea
                    :value="authorData[index]"
                    v-auto-textarea
                    @input="
                      handleAuthorChange(
                        ($event.target as HTMLTextAreaElement).value,
                        index,
                      )
                    "
                    >{{ authorData[index] }}</textarea
                  >
                </div>
                <div class="basic-tbody-cell" v-for="(items, key) in elements">
                  <textarea
                    :value="items"
                    v-auto-textarea
                    @input="
                      basicInfo.handleValueChange(
                        ($event.target as HTMLTextAreaElement).value,
                        index,
                        key,
                      )
                    "
                  ></textarea>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="intervention-description">
          <div class="intervention-header">
            <button
              class="btn-icon"
              :class="{ rotate: !interventionDescription.expand }"
              type="button"
              @click="interventionDescription.toggleExpand"
            >
              <Icon
                icon="mingcute:up-line"
                width="20"
                height="20"
                color="var(--neutral-500)"
              />
            </button>
            <div class="font-h3">Intervention Description</div>
          </div>
          <div
            class="intervention-table"
            :style="{
              '---scopeHeight':
                interventionDescription.totalPage > 1
                  ? 'calc(100% - 46px)'
                  : '100%',
              '---visible':
                interventionDescription.totalPage > 1 ? 'visible' : 'hidden',
            }"
            v-show="interventionDescription.expand"
            v-if="interventionDescription.data.head.length > 0"
          >
            <div
              class="intervention-thead"
              :style="{
                gridTemplateColumns: `52px 150px repeat(${interventionDescription.data.head.length}, 1fr)`,
              }"
            >
              <div class="intervention-thead-cell">NO.</div>
              <div class="intervention-thead-cell">Author (year), country</div>
              <div
                class="intervention-thead-cell"
                v-for="items in interventionDescription.data.head"
              >
                {{ items }}
              </div>
            </div>
            <div class="intervention-body">
              <div
                class="row"
                :style="{
                  gridTemplateColumns: `52px 150px repeat(${interventionDescription.data.head.length}, 1fr)`,
                }"
                v-for="(_, index) in interventionDescription.data.body"
              >
                <div class="intervention-tbody-cell">{{ index + 1 }}</div>
                <div class="intervention-tbody-cell">
                  <textarea
                    :value="authorData[index]"
                    v-auto-textarea
                    readonly
                    disabled
                  ></textarea>
                </div>
                <div
                  class="intervention-tbody-cell"
                  v-for="items in interventionDescription.data.head"
                >
                  <textarea
                    :value="interventionDescription.data.body[index]![items]"
                    v-auto-textarea
                    @input="
                      interventionDescription.handleValueChange(
                        ($event.target as HTMLTextAreaElement).value,
                        index,
                        items,
                      )
                    "
                  ></textarea>
                </div>
              </div>
            </div>
            <div
              class="pagination"
              v-if="interventionDescription.totalPage > 1"
            >
              <button
                type="button"
                @click="interventionDescription.handlePage(-1)"
              >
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
                  v-model="interventionDescription.activePage"
                />
                /{{ interventionDescription.totalPage }}頁
              </div>
              <button
                type="button"
                @click="interventionDescription.handlePage(+1)"
              >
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
            class="intervention-no-data"
            v-show="interventionDescription.expand"
            v-else
          >
            <Icon
              icon="material-symbols:search-off-rounded"
              width="60"
              height="60"
              color="var(--neutral-300)"
            />
            <div>未設定介入措施</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<style lang="scss" scoped>
.table {
  .data-wrapper {
    box-sizing: border-box;
    padding: 20px;
    border-radius: 24px;
    border: 1px solid var(--neutral-200);
    display: flex;
    flex-direction: column;
    row-gap: 24px;
    .header {
      font-family: Noto Sans TC;
      font-size: 16px;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .main {
      // max-height: calc(100vh - 406px);
      margin-right: -8px;
      padding-right: 8px;
      display: flex;
      flex-direction: column;
      row-gap: 20px;
      overflow-y: auto;
      .basic-info {
        display: flex;
        flex-direction: column;
        row-gap: 20px;
        .basic-header {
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
        .basic-table {
          .basic-thead {
            display: grid;
            grid-template-columns: 52px 150px repeat(5, 1fr);
            column-gap: 10px;
            .basic-thead-cell {
              display: flex;
              align-items: center;
              justify-content: center;
              text-align: center;
              background: var(--primary-100);
              border-radius: 8px;
              padding: 4px 12px;
              box-sizing: border-box;
              min-height: 56px;
            }
          }
          .basic-body {
            display: flex;
            flex-direction: column;
            row-gap: 10px;
            margin-top: 10px;
            .row {
              display: grid;
              grid-template-columns: 52px 150px repeat(5, 1fr);
              column-gap: 10px;
              &:first-child {
                background: transparent;
              }
              .basic-tbody-cell {
                display: flex;
                justify-content: start;
                align-items: start;
                min-height: 56px;
                padding: 4px 12px;
                border-radius: 8px;
                box-sizing: border-box;
                border: 1px solid transparent;
                &:focus-within {
                  border: 1px solid var(--primary-500);
                }
                &:not(:first-of-type) {
                  background: var(--neutral-100);
                }
                textarea {
                  width: 100%;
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
      }
      .intervention-description {
        display: flex;
        flex-direction: column;
        row-gap: 20px;
        .intervention-header {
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
        .intervention-table {
          position: relative;
          display: flex;
          flex-direction: column;
          row-gap: 10px;
          &::before {
            content: "";
            position: absolute;
            left: 216px;
            height: var(---scopeHeight);
            border-right: 2px dashed var(--primary-500);
            visibility: var(---visible);
          }
          .intervention-thead {
            display: grid;

            column-gap: 10px;
            .intervention-thead-cell {
              display: flex;
              align-items: center;
              justify-content: center;
              text-align: center;
              background: var(--primary-100);
              border-radius: 8px;
              padding: 4px 12px;
              box-sizing: border-box;
              min-height: 56px;
            }
          }
          .intervention-body {
            display: flex;
            flex-direction: column;
            row-gap: 10px;
            .row {
              display: grid;
              column-gap: 10px;
              .intervention-tbody-cell {
                display: flex;
                justify-content: start;
                align-items: start;
                min-height: 56px;
                padding: 4px 12px;
                border-radius: 8px;
                background: var(--neutral-100);
                box-sizing: border-box;
                border: 1px solid transparent;
                &:focus-within {
                  border: 1px solid var(--primary-500);
                }
                &:nth-of-type(1),
                &:nth-of-type(2) {
                  background: transparent;
                }
                textarea {
                  width: 100%;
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
          display: flex;
          justify-content: center;
          column-gap: 20px;
          margin-left: 212px;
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
      .intervention-no-data {
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        padding: 96px 0;
      }
    }
  }
}
</style>

<script setup lang="ts">
import { ref, computed, reactive, onMounted } from "vue";
import { useTopicStore } from "../../stores/topic";
import { useResult3Store } from "../../stores/result3";
import { useToastStore } from "../../stores/toast";
import { useDialogStore } from "../../stores/dialog";
import TipsWrapper from "../../components/TipsWrapper.vue";
import Risk from "../../components/Risk.vue";
import OverallDomain from "../../components/OverallDomain.vue";
import { Icon } from "@iconify/vue";
import { capitalize } from "../../composable/font";
import type { Studies, PicoData, Domain } from "../../types/topic";
import Table3Domain from "../../components/Table3Domain.vue";
import { formatDateToMinute } from "../../composable/date";
import { onBeforeRouteLeave } from "vue-router";

const topicStore = useTopicStore();
const resultStore = useResult3Store();
const toastStore = useToastStore();
const dialogStore = useDialogStore();

const action = reactive({
  detailShow: false,
  handleOpen: (elements: Studies) => {
    resultStore.apiGetTopicResultsTable3(
      topicStore.active.topic_id,
      elements.task_id,
    );
    action.detailShow = true;
  },
  handleClose: () => {
    action.detailShow = false;
  },
});
const table3_1 = reactive({
  expand: true,
  data: computed(() => {
    return resultStore.data.pico_data;
  }),
  toggleExpand: () => {
    table3_1.expand = !table3_1.expand;
  },
  handleValueChange: (e: string, keys: PicoData) => {
    resultStore.setPicoChange(e, keys);
  },
});

const expandList = ref<boolean[]>(
  Array.from({ length: resultStore.data.rob_data.domains.length }, () => false),
);

const expandOverall = ref<boolean>(false);

const toggleExpand = (index: number) => {
  expandList.value[index] = !expandList.value[index];
};

const toggleExpandOverall = () => {
  expandOverall.value = !expandOverall.value;
};

const handleSave = () => {
  resultStore.save(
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

const openFlow = (element: Domain, index: number) => {
  switch (index) {
    case 0:
      dialogStore.openModal("domainFlow", {
        title: "D1",
        detail: "",
        target: "",
        value: {
          ...element,
        },
      });
      return;
    case 1:
      dialogStore.openModal("domainFlow", {
        title: "D2A",
        detail: "",
        target: "",
        value: {
          ...element,
        },
      });
      return;
    case 2:
      dialogStore.openModal("domainFlow", {
        title: "D2B",
        detail: "",
        target: "",
        value: {
          ...element,
        },
      });
      return;
    case 3:
      dialogStore.openModal("domainFlow", {
        title: "D3",
        detail: "",
        target: "",
        value: {
          ...element,
        },
      });
      return;
    case 4:
      dialogStore.openModal("domainFlow", {
        title: "D4",
        detail: "",
        target: "",
        value: {
          ...element,
        },
      });
      return;
    case 5:
      dialogStore.openModal("domainFlow", {
        title: "D5",
        detail: "",
        target: "",
        value: {
          ...element,
        },
      });
      return;

    default:
      break;
  }
};

const openOverallFlow = () => {
  dialogStore.openModal("domainFlow", {
    title: "Overall",
    detail: "",
    target: "",
  });
};

onMounted(() => {
  resultStore.apiGetTopicResultsTable3(topicStore.active.topic_id);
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
    <div class="banner">
      <div class="container" :class="{ detail_show: action.detailShow }">
        <div class="data-wrapper">
          <div class="header">
            <div>
              <div class="font-h3 color-n-5">Risk of Bias</div>
              <div class="color-n-3">
                Summary of risk of bias for each component assessed for each
                trial.
              </div>
            </div>
          </div>
          <div class="main">
            <div class="table-wrapper">
              <div class="columns-key">
                <div class="key"><!-- 表格用空白標籤 --></div>
                <div
                  class="key"
                  v-for="items in resultStore.traffic_light_data.columns"
                >
                  {{ items }}
                </div>
                <div class="key"><!-- 表格用空白標籤 --></div>
              </div>
              <div class="light-form">
                <div
                  class="columns-val"
                  v-for="elements in resultStore.traffic_light_data.studies"
                  @click="action.handleOpen(elements)"
                >
                  <div
                    class="val-wrapper"
                    :style="{
                      borderRadius:
                        resultStore.traffic_light_data.studies.length === 1
                          ? '8px'
                          : '',
                    }"
                  >
                    <div class="val">{{ elements.study_id }}</div>
                    <div class="val" v-for="items in elements.judgments">
                      <Risk :module="items" />
                    </div>
                  </div>
                  <button class="action" type="button">
                    <Icon
                      icon="material-symbols:arrow-forward-ios-rounded"
                      width="20"
                      height="20"
                      color="var(--neutral-400)"
                    />
                  </button>
                </div>
              </div>
            </div>
            <div class="sign">
              <div class="sign-items">
                <Risk module="Low" />
                <div>Low risk</div>
              </div>
              <div class="sign-items">
                <Risk module="High" />
                <div>High risk</div>
              </div>
              <div class="sign-items">
                <Risk module="Some concerns" />
                <div>Some concerns</div>
              </div>
            </div>
            <ul class="column_labels">
              <li
                v-for="(elements, key) in resultStore.traffic_light_data
                  .column_labels"
              >
                {{ key + ": " + elements }}
              </li>
            </ul>
          </div>
        </div>
        <TipsWrapper
          title="說明"
          describe="提示：點擊 Domain 可以展開編輯詳細資訊，包含Response和Comment。"
        />
      </div>
      <div class="container" :class="{ detail_show: action.detailShow }">
        <div class="detail-wrapper">
          <div class="header">
            <div class="title">
              <button
                class="btn-icon"
                type="button"
                @click="action.handleClose"
              >
                <Icon
                  icon="material-symbols:arrow-back-ios-new-rounded"
                  width="20"
                  height="20"
                  color="var(--neutral-400)"
                />
              </button>
              <div>
                <div class="font-h3 color-n-5 weight-7">
                  {{ resultStore.data.filename }}
                </div>
                <div class="color-n-3">
                  上傳日期：{{
                    formatDateToMinute(resultStore.data.created_at)
                  }}
                </div>
              </div>
            </div>
            <button class="btn-primary" type="button" @click="handleSave">
              <Icon
                icon="material-symbols:login-rounded"
                width="20"
                height="20"
                color="var(--neutral-000)"
              />
              <div>儲存</div>
            </button>
          </div>
          <div class="main">
            <div class="table3_1">
              <div class="table3_1-header">
                <button
                  class="btn-icon"
                  :class="{ rotate: !table3_1.expand }"
                  type="button"
                  @click="table3_1.toggleExpand"
                >
                  <Icon
                    icon="mingcute:up-line"
                    width="20"
                    height="20"
                    color="var(--neutral-500)"
                  />
                </button>
                <div class="font-h3">Table 3.1</div>
              </div>
              <ul class="pico_data" v-if="table3_1.expand">
                <li
                  class="pico_data-items"
                  v-for="(elements, keys) in table3_1.data"
                >
                  <div class="pico_data-key">{{ capitalize(keys) }}</div>
                  <textarea
                    class="pico_data-val"
                    v-auto-textarea
                    :value="elements"
                    @input="
                      table3_1.handleValueChange(
                        ($event.target as HTMLTextAreaElement).value,
                        keys,
                      )
                    "
                  ></textarea>
                </li>
              </ul>
            </div>
            <div class="rob-wrapper">
              <div class="rob-header font-h3">RoB 2.0 評估</div>
              <div
                class="rob-card"
                v-for="(elements, index) in resultStore.data.rob_data.domains"
              >
                <div class="card-header">
                  <button
                    class="card-title"
                    type="button"
                    @click="toggleExpand(index)"
                  >
                    <div
                      class="btn-icon"
                      :class="{ rotate: !expandList[index] }"
                    >
                      <Icon
                        icon="mingcute:up-line"
                        width="20"
                        height="20"
                        color="var(--neutral-500)"
                      />
                    </div>
                    <div>
                      {{ elements.domain_id + ": " + elements.domain_name }}
                    </div>
                  </button>
                  <div class="card-action">
                    <div
                      class="risk-judgment"
                      :class="{
                        high: elements.risk_judgment === 'High',
                        low: elements.risk_judgment === 'Low',
                        some_concerns:
                          elements.risk_judgment === 'Some concerns',
                      }"
                    >
                      {{ elements.risk_judgment }}
                    </div>
                    <button
                      class="btn-process"
                      type="button"
                      @click="openFlow(elements, index)"
                    >
                      <Icon
                        icon="mdi:eye-outline"
                        width="20"
                        height="20"
                        color="var(--neutral-500)"
                      />
                      <div>查看流程</div>
                    </button>
                  </div>
                </div>
                <Table3Domain
                  :elements="elements"
                  :index="index"
                  v-if="expandList[index]"
                />
              </div>
              <div class="rob-card">
                <div class="card-header">
                  <button
                    class="card-title"
                    type="button"
                    @click="toggleExpandOverall"
                  >
                    <div class="btn-icon" :class="{ rotate: !expandOverall }">
                      <Icon
                        icon="mingcute:up-line"
                        width="20"
                        height="20"
                        color="var(--neutral-500)"
                      />
                    </div>
                    <div>Overall Risk of Bias</div>
                  </button>
                  <div class="card-action">
                    <div
                      class="risk-judgment"
                      :class="{
                        high:
                          resultStore.data.rob_data.overall_risk_of_bias
                            .overall_judgement === 'High',
                        low:
                          resultStore.data.rob_data.overall_risk_of_bias
                            .overall_judgement === 'Low',
                        some_concerns:
                          resultStore.data.rob_data.overall_risk_of_bias
                            .overall_judgement === 'Some concerns',
                      }"
                    >
                      {{
                        resultStore.data.rob_data.overall_risk_of_bias
                          .overall_judgement
                      }}
                    </div>
                    <button
                      class="btn-process"
                      type="button"
                      @click="openOverallFlow()"
                    >
                      <Icon
                        icon="mdi:eye-outline"
                        width="20"
                        height="20"
                        color="var(--neutral-500)"
                      />
                      <div>查看流程</div>
                    </button>
                  </div>
                </div>
                <div class="card-body" v-if="expandOverall">
                  <OverallDomain
                    :data="resultStore.data.rob_data.overall_risk_of_bias"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
        <TipsWrapper
          title="說明"
          describe="提示：點擊 Domain 可以展開編輯詳細資訊，包含Response和Comment。"
        />
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.table {
  position: relative;
  display: flex;
  flex-direction: column;
  row-gap: 24px;
  width: 100%;
  margin-right: -48px;
  padding-right: 48px;
  .banner {
    display: flex;
    column-gap: 48px;
    width: calc(200% + 48px);
    .container {
      width: 50%;
      display: flex;
      flex-direction: column;
      row-gap: 10px;
      transition: transform 0.7s;
    }
    .data-wrapper {
      height: fit-content;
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
        row-gap: 24px;
        overflow-y: auto;
        .table-wrapper {
          .columns-key {
            display: grid;
            grid-template-columns: 180px repeat(7, 1fr) 58px;
            .key {
              display: flex;
              justify-content: center;
              align-items: center;
              height: 58px;
              padding: 10px;
              box-sizing: border-box;
            }
          }
          .light-form {
            .columns-val {
              display: grid;
              grid-template-columns: 1fr 48px;
              column-gap: 10px;
              cursor: pointer;
              .val-wrapper {
                display: grid;
                grid-template-columns: 180px repeat(7, 1fr);
                border: 1px solid var(--neutral-200);
                overflow: hidden;
                .val {
                  display: flex;
                  justify-content: center;
                  align-items: center;
                  padding: 10px;
                  &:not(:last-of-type) {
                    border-right: 1px solid var(--neutral-200);
                  }
                }
              }
              .action {
                position: relative;
                display: flex;
                justify-content: center;
                align-items: center;
                &::before {
                  content: "";
                  position: absolute;
                  z-index: -1;
                  width: 24px;
                  height: 24px;
                  border-radius: 50%;
                  display: flex;
                  justify-content: center;
                  align-items: center;
                  background: var(--neutral-200);
                  scale: 0;
                  transition: scale 0.3s;
                }
              }
              &:hover,
              &:active {
                .val-wrapper {
                  .val {
                    background: var(--primary-100);
                    border-color: var(--primary-200);
                  }
                }
                .action::before {
                  scale: 1;
                }
              }
              &:not(:last-of-type) {
                .val-wrapper {
                  border-bottom: none;
                }
              }
              &:first-of-type {
                .val-wrapper {
                  border-radius: 8px 8px 0 0;
                }
              }
              &:last-of-type {
                .val-wrapper {
                  border-radius: 0 0 8px 8px;
                }
              }
            }
          }
        }
        .sign {
          display: flex;
          flex-direction: column;
          row-gap: 10px;
          .sign-items {
            display: flex;
            align-items: center;
            column-gap: 10px;
            font-family: Noto Sans TC;
            font-size: 16px;
            font-weight: 400;
            color: var(--neutral-500);
          }
        }
      }
    }
    .detail-wrapper {
      box-sizing: border-box;
      border-radius: 24px;
      border: 1px solid var(--neutral-200);
      background: var(--neutral-000);
      padding: 20px;
      display: flex;
      flex-direction: column;
      row-gap: 24px;
      transition: transform 0.7s;
      .header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        font-family: Noto Sans TC;
        font-size: 16px;
        height: 48px;
        .title {
          display: flex;
          align-items: center;
          column-gap: 10px;
        }
      }
      .main {
        display: flex;
        flex-direction: column;
        row-gap: 24px;
        // max-height: calc(100vh - 506px);
        margin-right: -8px;
        padding-right: 8px;
        overflow-y: auto;
        .table3_1 {
          display: grid;
          row-gap: 24px;
          .table3_1-header {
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
          .pico_data {
            display: grid;
            row-gap: 10px;
            .pico_data-items {
              display: grid;
              grid-template-columns: 100px 1fr;
              column-gap: 10px;
              .pico_data-key {
                display: flex;
                justify-content: start;
                align-items: start;
                font-family: Noto Sans TC;
                font-size: 16px;
                font-weight: 400;
                color: var(--neutral-500);
              }
              .pico_data-val {
                min-height: 40px;
                padding: 8px 10px;
                box-sizing: border-box;
                width: 100%;
                background: var(--neutral-100);
                color: var(--neutral-500);
                border-radius: 8px;
                font-family: Noto Sans TC;
                font-size: 16px;
                font-weight: 400;
                border: 1px solid transparent;
                &:focus {
                  border: 1px solid var(--primary-500);
                }
                &::placeholder {
                  color: var(--neutral-300);
                }
              }
            }
          }
        }
        .rob-wrapper {
          display: grid;
          row-gap: 20px;
          .rob-header {
            font-family: Noto Sans TC;
            color: var(--neutral-500);
          }
          .rob-card {
            background: var(--neutral-100);
            border-radius: 8px;
            border: 1px solid var(--neutral-200);
            box-sizing: border-box;
            overflow: hidden;
            .card-header {
              box-sizing: border-box;
              display: grid;
              grid-template-columns: 1fr auto;
              align-items: center;
              height: 64px;
              .card-title {
                display: flex;
                align-items: center;
                height: 100%;
                column-gap: 12px;
                padding: 8px 0 8px 12px;
                box-sizing: border-box;
                .btn-icon {
                  transition: rotate 0.3s;
                  &.rotate {
                    rotate: 180deg;
                  }
                }
              }
              .card-action {
                display: flex;
                column-gap: 12px;
                padding: 8px 12px 8px 0;
                box-sizing: border-box;
                .risk-judgment {
                  display: flex;
                  justify-content: center;
                  align-items: center;
                  min-width: 55px;
                  height: 40px;
                  padding: 0 10px;
                  box-sizing: border-box;
                  border-radius: 8px;
                  border: 1px solid;
                  white-space: nowrap;

                  &.high {
                    color: var(--danger-500);
                    border-color: var(--danger-300);
                    background: var(--danger-100);
                  }
                  &.low {
                    color: var(--success-500);
                    border-color: var(--success-300);
                    background: var(--success-100);
                  }
                  &.some_concerns {
                    color: var(--remind-500);
                    border-color: var(--remind-300);
                    background: var(--remind-100);
                  }
                }
                .btn-process {
                  display: flex;
                  align-items: center;
                  justify-content: center;
                  column-gap: 8px;
                  height: 40px;
                  padding: 0 10px;
                  border-radius: 8px;
                  border: 1px solid var(--neutral-200);
                  background: var(--neutral-000);
                  white-space: nowrap;
                }
              }
            }
            .card-body {
              background: var(--neutral-000);
              padding: 0 20px;
              border-top: 1px solid var(--neutral-200);
            }
          }
        }
      }
    }
    .detail_show {
      transform: translateX(calc(-100% - 48px));
    }
  }
}
</style>

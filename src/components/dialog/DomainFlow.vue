<script lang="ts" setup>
import { ref, computed } from "vue";
import { useDialogStore } from "../../stores/dialog";
import { VueFlow, useVueFlow } from "@vue-flow/core";
import { data } from "../../composable/flow-chart";
import type { Domain, DomainName } from "../../types/topic";
import { Icon } from "@iconify/vue";

const dialogStore = useDialogStore();

const { onInit, onNodeDragStop, onConnect, addEdges } = useVueFlow();

const nodes = computed(() => {
  if (
    dialogStore.describe.title !== "Overall" &&
    dialogStore.describe.title !== "D2A"
  ) {
    return data[dialogStore.describe.title as DomainName](
      dialogStore.describe.value as Domain,
    ).initialNodes;
  }
});

const edges = computed(() => {
  if (
    dialogStore.describe.title !== "Overall" &&
    dialogStore.describe.title !== "D2A"
  ) {
    return data[dialogStore.describe.title as DomainName](
      dialogStore.describe.value as Domain,
    ).initialEdges;
  }
});

const nodesD2A = computed(() => {
  if (dialogStore.describe.title === "D2A") {
    return {
      part1: data[dialogStore.describe.title as DomainName](
        dialogStore.describe.value as Domain,
      ).initialNodes1,
      part2: data[dialogStore.describe.title as DomainName](
        dialogStore.describe.value as Domain,
      ).initialNodes2,
    };
  }
});

const edgesD2A = computed(() => {
  if (dialogStore.describe.title === "D2A") {
    return {
      part1: data[dialogStore.describe.title as DomainName](
        dialogStore.describe.value as Domain,
      ).initialEdges1,
      part2: data[dialogStore.describe.title as DomainName](
        dialogStore.describe.value as Domain,
      ).initialEdges2,
    };
  }
});

// our dark mode toggle flag
const dark = ref(false);

onInit((vueFlowInstance) => {
  vueFlowInstance.fitView();
});

onNodeDragStop(({ event, nodes, node }) => {
  console.log("Node Drag Stop", { event, nodes, node });
});

onConnect((connection) => {
  addEdges(connection);
});

const close = () => {
  dialogStore.closeModal("domainFlow");
};
</script>
<template>
  <div class="domain-flow" v-if="dialogStore.status.domainFlow">
    <div class="card">
      <button class="btn-icon btn-close" type="button" @click="close">
        <Icon icon="material-symbols:close-rounded" width="20" height="20" />
      </button>
      <div class="main">
        <div class="overall" v-if="dialogStore.describe.title === 'Overall'">
          <div class="domain low">
            <div class="info">
              <div class="reverse low">Low risk</div>
              in all domains
            </div>
            <div class="arrow-right"></div>
            <div class="status">Low risk</div>
          </div>
          <div class="domain someconcerns">
            <div class="info">
              <div class="reverse someconcerns">Some concerns</div>
              in any domains
              <div class="symbol">+</div>
              <div class="text-high">NO</div>
              <div class="reverse high">High risk</div>
              in all domains
            </div>
            <div class="arrow-right"></div>
            <div class="status">Some concerns</div>
          </div>
          <div class="domain high">
            <div class="info">
              <div class="reverse high">High risk</div>
              in any one of the domains
            </div>
            <div class="arrow-right"></div>
            <div class="status">High risk</div>
          </div>
        </div>
        <div class="d2a" v-else-if="dialogStore.describe.title === 'D2A'">
          <div class="question">
            <div class="part">
              <div class="p-head">Part 1: Question 2.1 to 2.5</div>
              <VueFlow
                id="flow-part1"
                :nodes="nodesD2A?.part1"
                :edges="edgesD2A?.part1"
                :class="{ dark }"
                class="basic-flow"
                :default-viewport="{ zoom: 0.7 }"
                :min-zoom="0.2"
                :max-zoom="4"
              >
              </VueFlow>
            </div>
            <div class="part">
              <div class="p-head">Part 2: Question 2.6 to 2.7</div>
              <VueFlow
                id="flow-part2"
                :nodes="nodesD2A?.part2"
                :edges="edgesD2A?.part2"
                :class="{ dark }"
                class="basic-flow"
                :default-viewport="{ zoom: 0.5 }"
                :min-zoom="0.2"
                :max-zoom="4"
              >
              </VueFlow>
            </div>
          </div>
          <div class="criteria">
            <div class="symbol">
              <div class="title">Criteria for the domain</div>
            </div>
            <div class="domain-wrapper">
              <div class="domain low">
                <div class="info">
                  <div class="reverse low">Low risk</div>
                  in all domains
                </div>
                <div class="arrow-right"></div>
                <div class="status">Low risk</div>
              </div>
              <div class="domain someconcerns">
                <div class="info">
                  <div class="reverse someconcerns">Some concerns</div>
                  in any domains
                  <div class="symbol">+</div>
                  <div class="text-high">NO</div>
                  <div class="reverse high">High risk</div>
                  in all domains
                </div>
                <div class="arrow-right"></div>
                <div class="status">Some concerns</div>
              </div>
              <div class="domain high">
                <div class="info">
                  <div class="reverse high">High risk</div>
                  in any one of the domains
                </div>
                <div class="arrow-right"></div>
                <div class="status">High risk</div>
              </div>
            </div>
          </div>
        </div>
        <VueFlow
          :nodes="nodes"
          :edges="edges"
          :class="{ dark }"
          class="basic-flow"
          :default-viewport="{ zoom: 0.5 }"
          :min-zoom="0.2"
          :max-zoom="4"
          v-else
        >
        </VueFlow>
      </div>
    </div>
  </div>
</template>
<style lang="scss" scoped>
.domain-flow {
  .card {
    position: relative;
    z-index: 10;
    width: 1300px;
    min-height: 600px;
    background: var(--neutral-000);
    border-radius: 8px;
    .btn-close {
      position: absolute;
      z-index: 51;
      top: 15px;
      right: 15px;
    }
    .main {
      min-height: 600px;
      position: relative;
      z-index: 50;
      display: flex;
      align-items: center;
      justify-content: center;
      box-sizing: border-box;
      .overall {
        height: 100%;
        width: 1000px;
        display: flex;
        flex-direction: column;
        row-gap: 38px;
        justify-content: center;
        align-items: center;
        .domain {
          display: grid;
          grid-template-columns: 610px 200px 190px;
          align-items: center;
          height: 68px;
          &.low {
            --wcolor: var(--success-500);
            --color: var(--success-300);
            --lcolor: var(--success-100);
          }
          &.someconcerns {
            --wcolor: var(--remind-500);
            --color: var(--remind-300);
            --lcolor: var(--remind-100);
            .status {
              color: var(--wcolor);
            }
          }
          &.high {
            --wcolor: var(--danger-500);
            --color: var(--danger-300);
            --lcolor: var(--danger-100);
          }
          .info {
            display: flex;
            justify-content: center;
            align-items: center;
            display: flex;
            border: 2px solid;
            border-radius: 8px;
            border-color: var(--color);
            height: 68px;

            .reverse {
              padding: 0 10px;
              margin: 0 10px;
              border-radius: 8px;
              &.low {
                background: var(--success-100);
                color: var(--success-500);
              }
              &.someconcerns {
                background: var(--remind-100);
                color: var(--remind-500);
              }
              &.high {
                background: var(--danger-100);
                color: var(--danger-500);
              }
            }
            .symbol {
              font-size: 32px;
              font-weight: 700;
              color: #000;
              margin: 0 10px;
            }
          }
          .arrow-right {
            height: 10px;
            background: var(--color);
            clip-path: polygon(
              0 calc(50% - 1px),
              calc(100% - 10px) calc(50% - 1px),
              calc(100% - 10px) 0,
              100% 50%,
              calc(100% - 10px) 100%,
              calc(100% - 10px) calc(50% + 1px),
              0 calc(50% + 1px)
            );
          }
          .status {
            display: flex;
            justify-content: center;
            align-items: center;
            background: var(--color);
            color: var(--neutral-000);
            border-radius: 8px;
            height: 68px;
          }
        }
      }
      .d2a {
        display: flex;
        flex-direction: column;
        row-gap: 12px;
        width: 100%;
        height: 770px;
        .question {
          display: grid;
          grid-template-columns: 724px 1fr;
          height: 560px;

          .part {
            margin-top: 20px;
            padding: 0 20px;
            &:not(:first-of-type) {
              border-left: 2px dashed var(--neutral-200);
            }
            .p-head {
              font-size: 20px;
              font-weight: 700;
              color: #000000;
              height: 32px;
            }
            .basic-flow {
              height: calc(100% - 32px);
            }
          }
        }
        .criteria {
          margin: 0 20px;
          box-sizing: border-box;
          border-top: 2px dashed var(--neutral-200);
          padding-top: 12px;
          display: grid;
          grid-template-columns: 1fr 1000px;
          align-items: center;
          height: 178px;
          .symbol {
            display: flex;
            justify-content: center;
            align-items: center;
            .title {
              font-size: 20px;
              font-weight: 700;
              color: #000000;
              width: 113px;
            }
          }
          .domain-wrapper {
            display: flex;
            flex-direction: column;
            row-gap: 12px;
            .domain {
              display: grid;
              grid-template-columns: 610px 200px 190px;
              align-items: center;
              height: 40px;
              &.low {
                --wcolor: var(--success-500);
                --color: var(--success-300);
                --lcolor: var(--success-100);
              }
              &.someconcerns {
                --wcolor: var(--remind-500);
                --color: var(--remind-300);
                --lcolor: var(--remind-100);
                .status {
                  color: var(--wcolor);
                }
              }
              &.high {
                --wcolor: var(--danger-500);
                --color: var(--danger-300);
                --lcolor: var(--danger-100);
              }
              .info {
                display: flex;
                justify-content: center;
                align-items: center;
                display: flex;
                border: 2px solid;
                border-radius: 8px;
                border-color: var(--color);
                height: 40px;

                .reverse {
                  padding: 0 10px;
                  margin: 0 10px;
                  border-radius: 8px;
                  &.low {
                    background: var(--success-100);
                    color: var(--success-500);
                  }
                  &.someconcerns {
                    background: var(--remind-100);
                    color: var(--remind-500);
                  }
                  &.high {
                    background: var(--danger-100);
                    color: var(--danger-500);
                  }
                }
                .symbol {
                  font-size: 32px;
                  font-weight: 700;
                  color: #000;
                  margin: 0 10px;
                }
              }
              .arrow-right {
                height: 10px;
                background: var(--color);
                clip-path: polygon(
                  0 calc(50% - 1px),
                  calc(100% - 10px) calc(50% - 1px),
                  calc(100% - 10px) 0,
                  100% 50%,
                  calc(100% - 10px) 100%,
                  calc(100% - 10px) calc(50% + 1px),
                  0 calc(50% + 1px)
                );
              }
              .status {
                display: flex;
                justify-content: center;
                align-items: center;
                background: var(--color);
                color: var(--neutral-000);
                border-radius: 8px;
                height: 40px;
              }
            }
          }
        }
      }
      .basic-flow {
        height: 600px;
      }
    }
  }
}
.vue-flow__handle::deep {
  width: 12px;
  height: 12px;
  background: #4ade80;
  border: 2px solid white;
}
</style>

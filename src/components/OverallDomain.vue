<script lang="ts" setup>
import { watch } from "vue";
import type { Judgment, OverallRiskOfBias } from "../types/topic";
import { useResult3Store } from "../stores/result3";
import BtnAnimation from "./BtnAnimation.vue";

const resultStore = useResult3Store();

const props = withDefaults(
  defineProps<{
    data: OverallRiskOfBias;
  }>(),
  {},
);

const responseJudgement = ["Low", "High", "Some concerns"];

const handleResponseChange = (e: Judgment) => {
  resultStore.setOverallJudgementRes(e);
};

const handleCommentsChange = (e: string) => {
  resultStore.setOverallJudgementComments(e);
};

const handleNotesChange = (e: string) => {
  resultStore.setOverallJudgementNotes(e);
};

const handleOptionalCommentsChange = (e: string) => {
  resultStore.setOverallOptionalComments(e);
};

const handleOptionalNotesChange = (e: string) => {
  resultStore.setOverallOptionalNotes(e);
};

const handleOptionRes = (e: string) => {
  resultStore.setOverallOptionRes(e);
};

const autoFillInOptionalComments = (reasoning: string) => {
  const autoComment = reasoning ? "【Reasoning】" + reasoning : "NA";
  handleOptionalCommentsChange(autoComment);
};

watch(
  () => props.data,
  (newVal) => {
    console.log(newVal);
  },
);
</script>
<template>
  <div class="overall">
    <div class="risk-of-bias-judgement">
      <div class="judgement-title">
        <div>Risk of Bias Judgement</div>
      </div>
      <div class="judgement-res">
        <div class="res-title">
          <div>Response:</div>
        </div>
        <ul class="res-wrapper">
          <li
            class="res-box"
            :class="{
              active: items === data.overall_judgement,
              low: items === 'Low',
              high: items === 'High',
              some_concerns: items === 'Some concerns',
            }"
            v-for="items in responseJudgement"
          >
            <button
              type="button"
              @click="handleResponseChange(items as Judgment)"
            >
              {{ items }}
            </button>
          </li>
        </ul>
      </div>
      <div class="judgement-comment">
        <div class="comment-title">
          <div>Comments:</div>
        </div>
        <textarea
          class="comments-value"
          placeholder="請輸入文字"
          :value="data.comments"
          @input="
            handleCommentsChange(($event.target as HTMLTextAreaElement).value)
          "
        ></textarea>
      </div>
      <div class="judgement-note">
        <div class="note-title">
          <div>Note:</div>
        </div>
        <textarea
          class="note-value"
          placeholder="請輸入文字"
          :value="data.notes"
          @input="
            handleNotesChange(($event.target as HTMLTextAreaElement).value)
          "
        ></textarea>
      </div>
    </div>
    <div class="optional">
      <div class="optional-title">
        <div>
          Optional: What is the predicted direction of bias arising from the
          randomization process?
        </div>
      </div>
      <div class="optional-res">
        <div class="res-title">
          <div>Response:</div>
        </div>
        <ul class="res-wrapper">
          <li v-for="items in data.optional.possible_answers">
            <button
              class="res-box"
              :class="{
                active: items.val === data.optional.predicted_direction,
              }"
              type="button"
              @click="handleOptionRes(items.val)"
            >
              {{ items.val }}
            </button>
          </li>
        </ul>
      </div>
      <div class="optional-reasoning">
        <div class="reasoning-title">
          <div>Reasoning:</div>
        </div>
        <div class="reasoning-value">
          {{ data.direction_reasoning }}
        </div>
      </div>
      <div class="optional-comments">
        <div class="comments-title">
          <div>Comments:</div>
          <BtnAnimation
            name="填入"
            @click="autoFillInOptionalComments(data.direction_reasoning)"
          />
        </div>
        <textarea
          class="comments-value"
          placeholder="請輸入文字"
          :value="data.optional.comments"
          @input="
            handleOptionalCommentsChange(
              ($event.target as HTMLTextAreaElement).value,
            )
          "
        ></textarea>
      </div>
      <div class="optional-note">
        <div class="note-title">
          <div>Note:</div>
        </div>
        <textarea
          class="note-value"
          placeholder="請輸入文字"
          :value="data.optional.notes"
          @input="
            handleOptionalNotesChange(
              ($event.target as HTMLTextAreaElement).value,
            )
          "
        ></textarea>
      </div>
    </div>
  </div>
</template>
<style lang="scss" scoped>
.overall {
  display: flex;
  flex-direction: column;
  .risk-of-bias-judgement {
    display: flex;
    flex-direction: column;
    row-gap: 14px;
    padding: 20px 0;
    box-sizing: border-box;
    .judgement-title {
      display: flex;
      column-gap: 10px;
    }
    .judgement-res {
      display: flex;
      align-items: center;
      column-gap: 16px;
      .res-title {
        display: flex;
        column-gap: 10px;
      }
      .res-wrapper {
        display: flex;
        column-gap: 16px;
        .res-box {
          height: 40px;
          min-width: 45px;
          box-sizing: border-box;
          padding: 0 10px;
          display: flex;
          justify-content: center;
          align-items: center;
          border-radius: 8px;
          border: 1px solid var(--neutral-200);
          background: var(--neutral-000);
          &.active.high {
            color: var(--danger-500);
            border-color: var(--danger-300);
            background: var(--danger-100);
          }
          &.active.low {
            color: var(--success-500);
            border-color: var(--success-300);
            background: var(--success-100);
          }
          &.active.some_concerns {
            color: var(--remind-500);
            border-color: var(--remind-300);
            background: var(--remind-100);
          }
        }
      }
    }
    .judgement-comment {
      display: flex;
      flex-direction: column;
      row-gap: 10px;
      .comment-title {
        display: flex;
        column-gap: 10px;
        align-items: center;
      }
      .comments-value {
        box-sizing: border-box;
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
        resize: vertical;
        &::placeholder {
          color: var(--neutral-300);
        }
      }
    }
    .judgement-note {
      display: flex;
      flex-direction: column;
      row-gap: 10px;
      .note-title {
        display: flex;
        column-gap: 10px;
        align-items: center;
      }
      .note-value {
        box-sizing: border-box;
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
        resize: vertical;
        &::placeholder {
          color: var(--neutral-300);
        }
      }
    }
  }
  .optional {
    display: flex;
    flex-direction: column;
    row-gap: 14px;
    padding: 20px 0;
    border-top: 1px solid var(--neutral-200);
    .optional-title {
      display: flex;
      column-gap: 10px;
    }
    .optional-res {
      display: flex;
      column-gap: 16px;
      align-items: center;
      .res-title {
        display: flex;
        column-gap: 10px;
      }
      .res-wrapper {
        display: flex;
        column-gap: 16px;
        .res-box {
          display: flex;
          justify-content: center;
          align-items: center;
          min-width: 45px;
          height: 40px;
          padding: 0 10px;
          box-sizing: border-box;
          border-radius: 8px;
          border: 1px solid var(--neutral-200);
          background: var(--neutral-000);
          color: var(--neutral-400);

          &.active {
            background: var(--neutral-300);
            color: var(--neutral-000);
          }
        }
      }
    }
    .optional-reasoning {
      display: flex;
      flex-direction: column;
      row-gap: 10px;
      .reasoning-title {
        display: flex;
        column-gap: 10px;
      }
      .reasoning-value {
        box-sizing: border-box;
        min-height: 40px;
        padding: 8px 10px;
        border-radius: 8px;
        border: 1px solid var(--neutral-200);
      }
    }
    .optional-comments {
      display: flex;
      flex-direction: column;
      row-gap: 10px;
      .comments-title {
        display: flex;
        align-items: center;
        column-gap: 10px;
      }
      .comments-value {
        box-sizing: border-box;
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
        resize: vertical;
        &::placeholder {
          color: var(--neutral-300);
        }
      }
    }
    .optional-note {
      display: flex;
      flex-direction: column;
      row-gap: 10px;
      .note-value {
        box-sizing: border-box;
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
        resize: vertical;
        &::placeholder {
          color: var(--neutral-300);
        }
      }
    }
  }
}
</style>

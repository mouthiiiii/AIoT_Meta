<script lang="ts" setup>
import type { Domain, Judgment, RobAnswer } from "../types/topic";
import BtnAnimation from "./BtnAnimation.vue";
import { useResult3Store } from "../stores/result3";

const props = withDefaults(
  defineProps<{
    elements: Domain;
    index: number;
  }>(),
  {},
);

const resultStore = useResult3Store();

const responseJudgement = ["Low", "High", "Some concerns"];

const handleResChange = (e: RobAnswer, i: number) => {
  resultStore.setResponse(e, i, props.index);
};

const handleQuesCommentsChange = (e: string, i: number) => {
  resultStore.setQuesComments(e, i, props.index);
};

const handleQuesNotesChange = (e: string, i: number) => {
  resultStore.setQuesNotes(e, i, props.index);
};

const handleResJudgmentChange = (e: Judgment) => {
  resultStore.setJudgement(e, props.index);
};

const handleCommentsChange = (e: string) => {
  resultStore.setJudgementComments(e, props.index);
};

const handleNotesChange = (e: string) => {
  resultStore.setJudgementNotes(e, props.index);
};

const handlePredictedChange = (e: string) => {
  resultStore.setPredicted(e, props.index);
};

const handleOptionalCommentsChange = (e: string) => {
  resultStore.setPredictedComments(e, props.index);
};

const handleOptionalNotesChange = (e: string) => {
  resultStore.setPredictedNotes(e, props.index);
};

const autoFillInQuesComments = (
  evidence: string,
  reasoning: string,
  i: number,
) => {
  const autoComment =
    "【Evidence】" + evidence + "\n" + "【Reasoning】" + reasoning;
  handleQuesCommentsChange(autoComment, i);
};

const autoFillInOptionalComments = (reasoning: string) => {
  const autoComment = reasoning ? "【Reasoning】" + reasoning : "NA";

  handleOptionalCommentsChange(autoComment);
};
</script>
<template>
  <div class="card-body">
    <div
      class="signaling_questions"
      v-for="(q, i) in elements.signaling_questions"
    >
      <div class="ques-title">
        {{ q.question_id + " " + q.question_text }}
      </div>
      <div class="ques-res">
        <div>Response:</div>
        <ul class="res-wrapper">
          <li v-for="items in q.possible_answers">
            <button
              class="res-box"
              :class="{
                active: items.val === q.response,
                red: items.color === 'red',
                green: items.color === 'green',
                black: items.color === 'black',
              }"
              type="button"
              @click="handleResChange(items.val, i)"
            >
              {{ items.val }}
            </button>
          </li>
        </ul>
      </div>
      <div class="evidence">
        <div class="evidence-title">
          <div>Evidence:</div>
          <div>({{ q.evidence.location }})</div>
        </div>
        <div class="evidence-value">{{ q.evidence.quote }}</div>
      </div>
      <div class="reasoning">
        <div class="reasoning-title">Reasoning:</div>
        <div class="reasoning-value">
          {{ q.evidence.explanation }}
        </div>
      </div>
      <div class="comments">
        <div class="comments-title">
          Comments:
          <BtnAnimation
            name="填入"
            @click="
              autoFillInQuesComments(
                q.evidence.quote,
                q.evidence.explanation,
                i,
              )
            "
          />
        </div>
        <textarea
          class="comments-value"
          placeholder="請輸入文字"
          v-auto-textarea
          :value="q.comments"
          @input="
            handleQuesCommentsChange(
              ($event.target as HTMLTextAreaElement).value,
              i,
            )
          "
        ></textarea>
      </div>
      <div class="note">
        <div class="note-title">Note:</div>
        <textarea
          class="note-value"
          placeholder="請輸入文字"
          v-auto-textarea
          :value="q.notes"
          @input="
            handleQuesNotesChange(
              ($event.target as HTMLTextAreaElement).value,
              i,
            )
          "
        ></textarea>
      </div>
    </div>
    <div class="risk-of-bias-judgement">
      <div class="judgement-title">Risk of Bias Judgement</div>
      <div class="judgement-res">
        <div>Response:</div>
        <ul class="res-wrapper">
          <li v-for="items in responseJudgement">
            <button
              class="res-box"
              :class="{
                active: items === elements.risk_judgment,
                low: items === 'Low',
                high: items === 'High',
                some_concerns: items === 'Some concerns',
              }"
              type="button"
              @click="handleResJudgmentChange(items as Judgment)"
            >
              {{ items }}
            </button>
          </li>
        </ul>
      </div>

      <div class="judgement-reasoning">
        <div class="reasoning-title">Reasoning:</div>
        <div class="reasoning-value">
          {{ elements.judgment_reasoning }}
        </div>
      </div>
      <div class="judgement-comment">
        <div class="comment-title">
          <div>Comments:</div>
        </div>
        <textarea
          class="comments-value"
          placeholder="請輸入文字"
          v-auto-textarea
          :value="elements.comments"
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
          v-auto-textarea
          :value="elements.notes"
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
          <li v-for="items in elements.optional.possible_answers">
            <button
              class="res-box"
              :class="{
                active: items.val === elements.optional.predicted_direction,
              }"
              type="button"
              @click="handlePredictedChange(items.val)"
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
          {{ elements.direction_reasoning }}
        </div>
      </div>
      <div class="optional-comments">
        <div class="comments-title">
          <div>Comments:</div>
          <BtnAnimation
            name="填入"
            @click="
              autoFillInOptionalComments(elements.direction_reasoning ?? '')
            "
          />
        </div>
        <textarea
          class="comments-value"
          placeholder="請輸入文字"
          v-auto-textarea
          :value="elements.optional.comments"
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
          v-auto-textarea
          :value="elements.optional.notes"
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
.card-body {
  background: var(--neutral-000);
  padding: 0 20px;
  border-top: 1px solid var(--neutral-200);

  .signaling_questions {
    display: flex;
    flex-direction: column;
    row-gap: 14px;
    padding: 20px 0;
    box-sizing: border-box;
    &:not(:first-of-type) {
      border-top: 1px solid var(--neutral-200);
    }
    .ques-title {
      display: flex;
    }
    .ques-res {
      display: flex;
      align-items: center;
      column-gap: 16px;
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
          &.active {
            &.red {
              color: var(--danger-500);
              border-color: var(--danger-300);
              background: var(--danger-100);
            }
            &.green {
              color: var(--success-500);
              border-color: var(--success-300);
              background: var(--success-100);
            }
            &.black {
              color: var(--neutral-000);
              border-color: var(--neutral-200);
              background: var(--neutral-300);
            }
          }
        }
      }
    }
    .evidence {
      display: flex;
      flex-direction: column;
      row-gap: 10px;
      .evidence-title {
        display: flex;
        justify-content: space-between;
      }
      .evidence-value {
        box-sizing: border-box;
        min-height: 40px;
        padding: 8px 10px;
        border-radius: 8px;
        border: 1px solid var(--neutral-200);
      }
    }
    .reasoning {
      display: flex;
      flex-direction: column;
      row-gap: 10px;
      .reasoning-title {
        display: flex;
      }
      .reasoning-value {
        box-sizing: border-box;
        min-height: 40px;
        padding: 8px 10px;
        border-radius: 8px;
        border: 1px solid var(--neutral-200);
      }
    }
    .comments {
      display: flex;
      flex-direction: column;
      row-gap: 10px;
      .comments-title {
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
        resize: none;
        &::placeholder {
          color: var(--neutral-300);
        }
      }
    }
    .note {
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
        resize: none;
        &::placeholder {
          color: var(--neutral-300);
        }
      }
    }
  }
  .risk-of-bias-judgement {
    display: flex;
    flex-direction: column;
    row-gap: 14px;
    padding: 20px 0;
    box-sizing: border-box;
    border-top: 1px solid var(--neutral-200);
    .judgement-title {
      display: flex;
    }
    .judgement-res {
      display: flex;
      align-items: center;
      column-gap: 16px;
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

    .judgement-reasoning {
      display: flex;
      flex-direction: column;
      row-gap: 10px;
      .reasoning-title {
        display: flex;
      }
      .reasoning-value {
        box-sizing: border-box;
        min-height: 40px;
        padding: 8px 10px;
        border-radius: 8px;
        border: 1px solid var(--neutral-200);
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
        resize: none;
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
        resize: none;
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
        resize: none;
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
        resize: none;
        &::placeholder {
          color: var(--neutral-300);
        }
      }
    }
  }
}
</style>

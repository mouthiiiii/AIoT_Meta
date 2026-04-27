export const FLOWCHART_QUESTION_TEXT_MAP: Record<
  string,
  Record<string, string>
> = {
  D1: {
    "1.1": "Allocation sequence random?",
    "1.2": "Allocation sequence concealed?",
    "1.3": "Baseline imbalances suggest problem?",
  },
  D2A: {
    "2.1": "Participants aware of intervention?",
    "2.2": "Personnel aware of intervention?",
    "2.3": "Deviations that arose because of the trial context?",
    "2.4": "Deviations affect outcome?",
    "2.5": "Deviations balanced between groups?",
    "2.6": "Appropriate analysis to estimate the effect of assignment?",
    "2.7":
      "Substantial impact of the failure to analyse participants in randomized groups?",
  },
  D2B: {
    "2.1": "Participants aware of intervention?",
    "2.2": "Personnel aware of intervention?",
    "2.3": "Balanced non-protocol interventions?",
    "2.4": "Failures in implementation affecting outcome?",
    "2.5": "Non-adherence affecting outcome?",
    "2.6": "Appropriate analysis to estimate the effect of adhering?",
  },
  D3: {
    "3.1": "Outcome data for all participants?",
    "3.2": "Evidence that result is not biased?",
    "3.3": "Missingness could depend on true value?",
    "3.4": "Likely that missingness depended on true value?",
  },
  D4: {
    "4.1": "Method of measuring the outcome inappropriate?",
    "4.2": "Measurement or ascertainment of outcome differ between groups?",
    "4.3": "Outcome assessors aware of intervention received?",
    "4.4":
      "Could assessment have been influenced by knowledge of intervention?",
    "4.5":
      "Likely that assessment was influenced by knowledge of intervention?",
  },
  D5: {
    "5.1": "Trial analyzed in accordance with a pre-specified plan?",
    "5.2": "Result selected from multiple outcome measurements?",
    "5.3": "Result selected from multiple analyses of the data?",
  },
};

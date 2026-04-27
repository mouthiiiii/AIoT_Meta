import { MarkerType, Position } from "@vue-flow/core";
import { FLOWCHART_QUESTION_TEXT_MAP as TEXTMAP } from "./flowchart-text-map";
import type { Domain, RobAnswer } from "../../types/topic";

const COLOR = {
  WEIGHTGREEN: "#236D14",
  WEIGHTRED: "#7D1818",
  WEIGHTYELLOW: "#897A09",
  WEIGHTGRAY: "#252D25",
  GREEN: "#5AD05A",
  RED: "#DD2D2D",
  YELLOW: "#FDE63E",
  GRAY: "#595F59",
  LIGHTGREEN: "#CCFFCD",
  LIGHTRED: "#FFD5D5",
  LIGHTYELLOW: "#FFF9CD",
  LIGHTGRAY: "#F5F5F5",
};

const dashedEdge = (
  edges: {
    filter: RobAnswer[];
    target: RobAnswer[];
    plural?: "Either" | "Both";
  }[],
  parentStatus?: boolean,
) => {
  if (parentStatus) {
    return {
      strokeDasharray: "5,5",
      opacity: "0.3",
    };
  }
  for (let i = 0; i < edges.length; i++) {
    const items = edges[i];

    if (!items?.plural) {
      if (items && items.target && !items.filter.includes(items.target[0]!)) {
        return {
          strokeDasharray: "5,5",
          opacity: "0.3",
        };
      } else {
        continue;
      }
    }
    if (items?.plural === "Either") {
      let fullfill = false;
      for (let j = 0; j < items?.target.length!; j++) {
        if (items && items.target && items.filter.includes(items.target[j]!)) {
          fullfill = true;
          break;
        } else {
          continue;
        }
      }
      if (!fullfill) {
        return {
          strokeDasharray: "5,5",
          opacity: "0.3",
        };
      }
    }
    if (items?.plural === "Both") {
      let fullfill = 0;
      for (let j = 0; j < items?.target.length; j++) {
        if (items.filter.includes(items.target[j]!)) fullfill++;
      }
      if (fullfill < items?.target.length) {
        return {
          strokeDasharray: "5,5",
          opacity: "0.3",
        };
      }
    }
  }
  return {
    strokeDasharray: "0",
    opacity: "1",
  };
};
const nodeStyle = (mode: "green" | "yellow" | "red" | "gray") => {
  const background =
    mode === "green"
      ? COLOR.LIGHTGREEN
      : mode === "yellow"
        ? COLOR.LIGHTYELLOW
        : mode === "red"
          ? COLOR.LIGHTRED
          : COLOR.LIGHTGRAY;
  const color =
    mode === "green"
      ? COLOR.WEIGHTGREEN
      : mode === "yellow"
        ? COLOR.WEIGHTYELLOW
        : mode === "red"
          ? COLOR.WEIGHTRED
          : COLOR.WEIGHTGRAY;
  return {
    background,
    color,
    border: "none",
    fontSize: "16px",
    width: "190px",
  };
};

const strokeStyle = (mode: "green" | "yellow" | "red" | "gray") => {
  const stroke =
    mode === "green"
      ? COLOR.GREEN
      : mode === "yellow"
        ? COLOR.YELLOW
        : mode === "red"
          ? COLOR.RED
          : COLOR.GRAY;
  return {
    stroke,
    strokeWidth: 2,
  };
};

const labelStyle = (
  bgcolor: string,
  edges: {
    filter: RobAnswer[];
    target: RobAnswer[];
    plural?: "Either" | "Both";
  }[],
  parentStatus?: boolean,
) => {
  if (parentStatus) {
    return {
      labelStyle: {
        fill: "white",
        fontSize: "14px",
        opacity: "0.3",
      },
      labelBgStyle: { fill: bgcolor, opacity: "0.3" },
      labelBgPadding: [10, 10] as [number, number],
      labelBgBorderRadius: 100,
    };
  }
  for (let i = 0; i < edges.length; i++) {
    const items = edges[i];

    if (!items?.plural) {
      if (items && items.target && !items.filter.includes(items.target[0]!)) {
        return {
          labelStyle: {
            fill: "white",
            fontSize: "14px",
            opacity: "0.3",
          },
          labelBgStyle: { fill: bgcolor, opacity: "0.3" },
          labelBgPadding: [10, 10] as [number, number],
          labelBgBorderRadius: 100,
        };
      } else {
        continue;
      }
    }
    if (items?.plural === "Either") {
      let fullfill = false;
      for (let j = 0; j < items?.target.length!; j++) {
        if (items && items.target && items.filter.includes(items.target[j]!)) {
          fullfill = true;
          break;
        } else {
          continue;
        }
      }
      if (!fullfill) {
        return {
          labelStyle: {
            fill: "white",
            fontSize: "14px",
            opacity: "0.3",
          },
          labelBgStyle: { fill: bgcolor, opacity: "0.3" },
          labelBgPadding: [10, 10] as [number, number],
          labelBgBorderRadius: 100,
        };
      }
    }
    if (items?.plural === "Both") {
      let fullfill = 0;
      for (let j = 0; j < items?.target.length; j++) {
        if (items.filter.includes(items.target[j]!)) fullfill++;
      }
      if (fullfill < items?.target.length) {
        return {
          labelStyle: {
            fill: "white",
            fontSize: "14px",
            opacity: "0.3",
          },
          labelBgStyle: { fill: bgcolor, opacity: "0.3" },
          labelBgPadding: [10, 10] as [number, number],
          labelBgBorderRadius: 100,
        };
      }
    }
  }
  return {
    labelStyle: {
      fill: "white",
      fontSize: "14px",
      opacity: "1",
    },
    labelBgStyle: { fill: bgcolor, opacity: "1" },
    labelBgPadding: [10, 10] as [number, number],
    labelBgBorderRadius: 100,
  };
};

export const D2B = (element: Domain) => {
  const q1 = element.signaling_questions?.[0];
  const q2 = element.signaling_questions?.[1];
  const q3 = element.signaling_questions?.[2];
  const q4 = element.signaling_questions?.[3];
  const q5 = element.signaling_questions?.[4];
  const q6 = element.signaling_questions?.[5];
  const initialNodes = [
    {
      id: "1",
      data: {
        label:
          q1 && q2
            ? q1.question_id +
              TEXTMAP.D2B![q1.question_id] +
              "\n" +
              "\n" +
              q2.question_id +
              TEXTMAP.D2B![q2.question_id]
            : "Loading...",
      },
      position: { x: 40, y: 90 },
      sourcePosition: Position.Right,
      targetPosition: Position.Left,
      style: { ...nodeStyle("gray") },
    },
    {
      id: "2",
      data: {
        label: q3
          ? q3.question_id + TEXTMAP.D2B![q3.question_id]
          : "Loading...",
      },
      position: { x: 361, y: 325 },
      sourcePosition: Position.Right,
      targetPosition: Position.Left,
      style: { ...nodeStyle("gray") },
    },
    {
      id: "3",
      data: {
        label:
          q4 && q5
            ? q4.question_id +
              TEXTMAP.D2B![q4.question_id] +
              "\n" +
              "\n" +
              q5.question_id +
              TEXTMAP.D2B![q5.question_id]
            : "Loading...",
      },
      position: { x: 491, y: 78 },
      targetPosition: Position.Left,
      sourcePosition: Position.Right,
      style: { ...nodeStyle("gray") },
    },
    {
      id: "4",
      data: {
        label: q6
          ? q6.question_id + TEXTMAP.D2B![q6.question_id]
          : "Loading...",
      },
      position: { x: 670, y: 361 },
      targetPosition: Position.Left,
      sourcePosition: Position.Right,
      style: { ...nodeStyle("gray") },
    },
    {
      id: "5",
      data: { label: "Low risk" },
      position: { x: 1070, y: 126 },
      targetPosition: Position.Left,
      style: { ...nodeStyle("green") },
    },
    {
      id: "6",
      data: { label: "Some concerns" },
      position: { x: 1070, y: 290 },
      targetPosition: Position.Left,
      style: { ...nodeStyle("yellow") },
    },
    {
      id: "7",
      data: { label: "High risk" },
      position: { x: 1070, y: 453 },
      targetPosition: Position.Left,
      style: { ...nodeStyle("red") },
    },
  ];
  const initialEdges = [];

  const e1_2 = {
    id: "e1-2",
    source: "1",
    target: "2",
    type: "straight",
    markerEnd: {
      type: MarkerType.ArrowClosed,
      color: COLOR.RED,
    },
    label: "Either Y/PY/NI",
    ...labelStyle(COLOR.RED, [
      {
        filter: ["Y", "PY", "NI"],
        target: [q1?.response as RobAnswer, q2?.response as RobAnswer],
        plural: "Either",
      },
    ]),
    style: {
      ...strokeStyle("red"),
      ...dashedEdge([
        {
          filter: ["Y", "PY", "NI"],
          target: [q1?.response as RobAnswer, q2?.response as RobAnswer],
          plural: "Either",
        },
      ]),
    },
  };
  const e1_3 = {
    id: "e1-3",
    source: "1",
    target: "3",
    type: "straight",
    markerEnd: {
      type: MarkerType.ArrowClosed,
      color: COLOR.GREEN,
    },
    label: "Both N/PN",
    ...labelStyle(COLOR.GREEN, [
      {
        filter: ["N", "PN"],
        target: [q1?.response as RobAnswer, q2?.response as RobAnswer],
        plural: "Both",
      },
    ]),
    style: {
      ...strokeStyle("green"),
      ...dashedEdge([
        {
          filter: ["N", "PN"],
          target: [q1?.response as RobAnswer, q2?.response as RobAnswer],
          plural: "Both",
        },
      ]),
    },
  };
  const e2_3 = {
    id: "e2-3",
    source: "2",
    target: "3",
    type: "straight",
    markerEnd: {
      type: MarkerType.ArrowClosed,
      color: COLOR.GREEN,
    },
    label: "NA/Y/PY",
    ...labelStyle(
      COLOR.GREEN,
      [
        {
          filter: ["NA", "Y", "PY"],
          target: [q3?.response as RobAnswer],
        },
      ],
      e1_2.labelStyle.opacity === "0.3",
    ),
    style: {
      ...strokeStyle("green"),
      ...dashedEdge(
        [
          {
            filter: ["NA", "Y", "PY"],
            target: [q3?.response as RobAnswer],
          },
        ],
        e1_2.style.strokeDasharray === "5,5",
      ),
    },
  };
  const e2_4 = {
    id: "e2-4",
    source: "2",
    target: "4",
    type: "straight",
    markerEnd: {
      type: MarkerType.ArrowClosed,
      color: COLOR.RED,
    },
    label: "N/PN/NI",
    ...labelStyle(
      COLOR.RED,
      [
        {
          filter: ["N", "PN", "NI"],
          target: [q3?.response as RobAnswer, q3?.response as RobAnswer],
        },
      ],
      e1_2.labelStyle.opacity === "0.3",
    ),
    style: {
      ...strokeStyle("red"),
      ...dashedEdge(
        [
          {
            filter: ["N", "PN", "NI"],
            target: [q3?.response as RobAnswer, q3?.response as RobAnswer],
          },
        ],
        e1_2.style.strokeDasharray === "5,5",
      ),
    },
  };
  const e3_4 = {
    id: "e3-4",
    source: "3",
    target: "4",
    type: "straight",
    markerEnd: {
      type: MarkerType.ArrowClosed,
      color: COLOR.RED,
    },
    label: "Either Y/PY/NI",
    ...labelStyle(
      COLOR.RED,
      [
        {
          filter: ["Y", "PY", "NI"],
          target: [q4?.response as RobAnswer, q5?.response as RobAnswer],
          plural: "Either",
        },
      ],
      e1_3.labelStyle.opacity === "0.3" && e2_3.labelStyle.opacity === "0.3",
    ),
    style: {
      ...strokeStyle("red"),
      ...dashedEdge(
        [
          {
            filter: ["Y", "PY", "NI"],
            target: [q4?.response as RobAnswer, q5?.response as RobAnswer],
            plural: "Either",
          },
        ],
        e1_3.style.strokeDasharray === "5,5" &&
          e2_3.style.strokeDasharray === "5,5",
      ),
    },
  };
  const e3_5 = {
    id: "e3-5",
    source: "3",
    target: "5",
    type: "straight",
    markerEnd: {
      type: MarkerType.ArrowClosed,
      color: COLOR.GREEN,
    },
    label: "Both NA/N/PN",
    ...labelStyle(
      COLOR.GREEN,
      [
        {
          filter: ["NA", "N", "PN"],
          target: [q4?.response as RobAnswer, q5?.response as RobAnswer],
          plural: "Both",
        },
      ],
      e1_3.labelStyle.opacity === "0.3" && e2_3.labelStyle.opacity === "0.3",
    ),
    style: {
      ...strokeStyle("green"),
      ...dashedEdge(
        [
          {
            filter: ["NA", "N", "PN"],
            target: [q4?.response as RobAnswer, q5?.response as RobAnswer],
            plural: "Both",
          },
        ],
        e1_3.style.strokeDasharray === "5,5" &&
          e2_3.style.strokeDasharray === "5,5",
      ),
    },
  };
  const e4_6 = {
    id: "e4-6",
    source: "4",
    target: "6",
    type: "straight",
    markerEnd: {
      type: MarkerType.ArrowClosed,
      color: COLOR.GREEN,
    },
    label: "Y/PY",
    ...labelStyle(
      COLOR.GREEN,
      [
        {
          filter: ["Y", "PY"],
          target: [q6?.response as RobAnswer],
        },
      ],
      e2_4.labelStyle.opacity === "0.3" && e3_4.labelStyle.opacity === "0.3",
    ),
    style: {
      ...strokeStyle("green"),
      ...dashedEdge(
        [
          {
            filter: ["Y", "PY"],
            target: [q6?.response as RobAnswer],
          },
        ],
        e2_4.style.strokeDasharray === "5,5" &&
          e3_4.style.strokeDasharray === "5,5",
      ),
    },
  };
  const e4_7 = {
    id: "e4-7",
    source: "4",
    target: "7",
    type: "straight",
    markerEnd: {
      type: MarkerType.ArrowClosed,
      color: COLOR.RED,
    },
    label: "N/PN/NI",
    ...labelStyle(
      COLOR.RED,
      [
        {
          filter: ["N", "PN", "NI"],
          target: [q6?.response as RobAnswer],
        },
      ],
      e2_4.labelStyle.opacity === "0.3" && e3_4.labelStyle.opacity === "0.3",
    ),
    style: {
      ...strokeStyle("red"),
      ...dashedEdge(
        [
          {
            filter: ["N", "PN", "NI"],
            target: [q6?.response as RobAnswer],
          },
        ],
        e2_4.style.strokeDasharray === "5,5" &&
          e3_4.style.strokeDasharray === "5,5",
      ),
    },
  };

  initialEdges.push(...[e1_2, e1_3, e2_3, e2_4, e3_4, e3_5, e4_6, e4_7]);
  return { initialNodes, initialEdges };
};

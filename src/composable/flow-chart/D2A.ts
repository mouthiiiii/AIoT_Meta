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

export const D2A = (element: Domain) => {
  const q1 = element.signaling_questions?.[0];
  const q2 = element.signaling_questions?.[1];
  const q3 = element.signaling_questions?.[2];
  const q4 = element.signaling_questions?.[3];
  const q5 = element.signaling_questions?.[4];
  const q6 = element.signaling_questions?.[5];
  const q7 = element.signaling_questions?.[6];
  const initialNodes1 = [
    {
      id: "1",
      data: {
        label:
          q1 && q2
            ? q1.question_id +
              TEXTMAP.D2A![q1.question_id] +
              "\n\n" +
              q2.question_id +
              TEXTMAP.D2A![q2.question_id]
            : "Loading...",
      },
      position: { x: 217, y: 63 },
      sourcePosition: Position.Bottom,
      style: { ...nodeStyle("gray") },
    },
    {
      id: "2",
      data: {
        label: q3
          ? q3.question_id + TEXTMAP.D2A![q3.question_id]
          : "Loading...",
      },
      position: { x: 20, y: 221 },
      sourcePosition: Position.Bottom,
      targetPosition: Position.Top,
      style: { ...nodeStyle("gray") },
    },
    {
      id: "3",
      data: {
        label: q4
          ? q4.question_id + TEXTMAP.D2A![q4.question_id]
          : "Loading...",
      },
      position: { x: 20, y: 365 },
      sourcePosition: Position.Bottom,
      targetPosition: Position.Top,
      style: { ...nodeStyle("gray") },
    },
    {
      id: "4",
      data: {
        label: q5
          ? q5.question_id + TEXTMAP.D2A![q5.question_id]
          : "Loading...",
      },
      position: { x: 20, y: 509 },
      sourcePosition: Position.Right,
      targetPosition: Position.Top,
      style: { ...nodeStyle("gray") },
    },
    {
      id: "5",
      data: {
        label: "Low risk",
      },
      position: { x: 516, y: 332 },
      targetPosition: Position.Left,
      style: { ...nodeStyle("green") },
    },
    {
      id: "6",
      data: {
        label: "Some concerns",
      },
      position: { x: 516, y: 422 },
      targetPosition: Position.Left,
      style: { ...nodeStyle("yellow") },
    },
    {
      id: "7",
      data: {
        label: "High risk",
      },
      position: { x: 516, y: 510 },
      targetPosition: Position.Left,
      style: { ...nodeStyle("red") },
    },
  ];
  const initialNodes2 = [
    {
      id: "8",
      data: {
        label: q6
          ? q6.question_id + TEXTMAP.D2A![q6.question_id]
          : "Loading...",
      },
      position: { x: 21, y: 60 },
      sourcePosition: Position.Bottom,
      style: { ...nodeStyle("gray") },
    },
    {
      id: "9",
      data: {
        label: q7
          ? q7.question_id + TEXTMAP.D2A![q7.question_id]
          : "Loading...",
      },
      position: { x: 61, y: 272 },
      sourcePosition: Position.Right,
      targetPosition: Position.Top,
      style: { ...nodeStyle("gray") },
    },
    {
      id: "10",
      data: {
        label: "Low risk",
      },
      position: { x: 361, y: 72 },
      targetPosition: Position.Left,
      style: { ...nodeStyle("green") },
    },
    {
      id: "11",
      data: {
        label: "Some concerns",
      },
      position: { x: 363, y: 284 },
      targetPosition: Position.Left,
      style: { ...nodeStyle("yellow") },
    },
    {
      id: "12",
      data: {
        label: "High risk",
      },
      position: { x: 363, y: 492 },
      targetPosition: Position.Left,
      style: { ...nodeStyle("red") },
    },
  ];

  const initialEdges1 = [];
  const initialEdges2 = [];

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
  const e1_5 = {
    id: "e1-5",
    source: "1",
    target: "5",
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
      color: COLOR.RED,
    },
    label: "Y/PY",
    ...labelStyle(
      COLOR.RED,
      [
        {
          filter: ["Y", "PY"],
          target: [q3?.response as RobAnswer],
        },
      ],
      e1_2.labelStyle.opacity === "0.3",
    ),
    style: {
      ...strokeStyle("red"),
      ...dashedEdge(
        [
          {
            filter: ["Y", "PY"],
            target: [q3?.response as RobAnswer],
          },
        ],
        e1_2.style.strokeDasharray === "5,5",
      ),
    },
  };
  const e2_5 = {
    id: "e2-5",
    source: "2",
    target: "5",
    type: "straight",
    markerEnd: {
      type: MarkerType.ArrowClosed,
      color: COLOR.GREEN,
    },
    label: "N/PN",
    ...labelStyle(
      COLOR.GREEN,
      [
        {
          filter: ["N", "PN"],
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
            filter: ["N", "PN"],
            target: [q3?.response as RobAnswer],
          },
        ],
        e1_2.style.strokeDasharray === "5,5",
      ),
    },
  };
  const e2_6 = {
    id: "e2-6",
    source: "2",
    target: "6",
    type: "straight",
    markerEnd: {
      type: MarkerType.ArrowClosed,
      color: COLOR.GRAY,
    },
    label: "Y/PY",
    ...labelStyle(
      COLOR.GRAY,
      [
        {
          filter: ["NI"],
          target: [q3?.response as RobAnswer],
        },
      ],
      e1_2.labelStyle.opacity === "0.3",
    ),
    style: {
      ...strokeStyle("gray"),
      ...dashedEdge(
        [
          {
            filter: ["NI"],
            target: [q3?.response as RobAnswer],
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
    label: "Y/PY/NI",
    ...labelStyle(
      COLOR.RED,
      [
        {
          filter: ["Y", "PY", "NI"],
          target: [q4?.response as RobAnswer],
        },
      ],
      e2_3.labelStyle.opacity === "0.3",
    ),
    style: {
      ...strokeStyle("red"),
      ...dashedEdge(
        [
          {
            filter: ["Y", "PY", "NI"],
            target: [q4?.response as RobAnswer],
          },
        ],
        e2_3.style.strokeDasharray === "5,5",
      ),
    },
  };
  const e3_6 = {
    id: "e3-6",
    source: "3",
    target: "6",
    type: "straight",
    markerEnd: {
      type: MarkerType.ArrowClosed,
      color: COLOR.GREEN,
    },
    label: "N/PN",
    ...labelStyle(
      COLOR.GREEN,
      [
        {
          filter: ["N", "PN"],
          target: [q4?.response as RobAnswer],
        },
      ],
      e2_3.labelStyle.opacity === "0.3",
    ),
    style: {
      ...strokeStyle("green"),
      ...dashedEdge(
        [
          {
            filter: ["N", "PN"],
            target: [q4?.response as RobAnswer],
          },
        ],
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
          target: [q5?.response as RobAnswer],
        },
      ],
      e3_4.labelStyle.opacity === "0.3",
    ),
    style: {
      ...strokeStyle("green"),
      ...dashedEdge(
        [
          {
            filter: ["Y", "PY"],
            target: [q5?.response as RobAnswer],
          },
        ],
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
          target: [q5?.response as RobAnswer],
        },
      ],
      e3_4.labelStyle.opacity === "0.3",
    ),
    style: {
      ...strokeStyle("red"),
      ...dashedEdge(
        [
          {
            filter: ["N", "PN", "NI"],
            target: [q5?.response as RobAnswer],
          },
        ],
        e3_4.style.strokeDasharray === "5,5",
      ),
    },
  };
  const e8_9 = {
    id: "e8-9",
    source: "8",
    target: "9",
    type: "straight",
    markerEnd: {
      type: MarkerType.ArrowClosed,
      color: COLOR.RED,
    },
    label: "N/PN/NI",
    ...labelStyle(COLOR.RED, [
      {
        filter: ["N", "PN", "NI"],
        target: [q6?.response as RobAnswer],
      },
    ]),
    style: {
      ...strokeStyle("red"),
      ...dashedEdge([
        {
          filter: ["N", "PN", "NI"],
          target: [q6?.response as RobAnswer],
        },
      ]),
    },
  };
  const e8_10 = {
    id: "e8-10",
    source: "8",
    target: "10",
    type: "straight",
    markerEnd: {
      type: MarkerType.ArrowClosed,
      color: COLOR.GREEN,
    },
    label: "Y/PY",
    ...labelStyle(COLOR.GREEN, [
      {
        filter: ["Y", "PY"],
        target: [q6?.response as RobAnswer],
      },
    ]),
    style: {
      ...strokeStyle("green"),
      ...dashedEdge([
        {
          filter: ["Y", "PY"],
          target: [q6?.response as RobAnswer],
        },
      ]),
    },
  };
  const e9_11 = {
    id: "e9-11",
    source: "9",
    target: "11",
    type: "straight",
    markerEnd: {
      type: MarkerType.ArrowClosed,
      color: COLOR.GREEN,
    },
    label: "N/PN",
    ...labelStyle(
      COLOR.GREEN,
      [
        {
          filter: ["N", "PN"],
          target: [q5?.response as RobAnswer],
        },
      ],
      e8_9.labelStyle.opacity === "0.3",
    ),
    style: {
      ...strokeStyle("green"),
      ...dashedEdge(
        [
          {
            filter: ["N", "PN"],
            target: [q5?.response as RobAnswer],
          },
        ],
        e8_9.style.strokeDasharray === "5,5",
      ),
    },
  };
  const e9_12 = {
    id: "e9-12",
    source: "9",
    target: "12",
    type: "straight",
    markerEnd: {
      type: MarkerType.ArrowClosed,
      color: COLOR.RED,
    },
    label: "Y/PY/NI",
    ...labelStyle(
      COLOR.RED,
      [
        {
          filter: ["Y", "PY", "NI"],
          target: [q5?.response as RobAnswer],
        },
      ],
      e8_9.labelStyle.opacity === "0.3",
    ),
    style: {
      ...strokeStyle("red"),
      ...dashedEdge(
        [
          {
            filter: ["Y", "PY", "NI"],
            target: [q5?.response as RobAnswer],
          },
        ],
        e8_9.style.strokeDasharray === "5,5",
      ),
    },
  };

  initialEdges1.push(...[e1_2, e1_5, e2_3, e2_5, e2_6, e3_4, e3_6, e4_6, e4_7]);
  initialEdges2.push(...[e8_9, e8_10, e9_11, e9_12]);
  return { initialNodes1, initialEdges1, initialNodes2, initialEdges2 };
};

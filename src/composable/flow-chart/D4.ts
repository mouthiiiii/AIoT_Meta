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

export const D4 = (element: Domain) => {
  const q1 = element.signaling_questions?.[0];
  const q2 = element.signaling_questions?.[1];
  const q3 = element.signaling_questions?.[2];
  const q4 = element.signaling_questions?.[3];
  const q5 = element.signaling_questions?.[4];
  const initialNodes = [
    {
      id: "1",
      data: {
        label: q1 ? q1.question_id + TEXTMAP.D4![q1.question_id] : "Loading...",
      },
      position: { x: 28.5, y: 597.5 },
      sourcePosition: Position.Top,
      style: { ...nodeStyle("gray") },
    },
    {
      id: "2",
      data: {
        label: q2 ? q2.question_id + TEXTMAP.D4![q2.question_id] : "Loading...",
      },
      position: { x: 28.5, y: 416.5 },
      sourcePosition: Position.Right,
      targetPosition: Position.Bottom,
      style: { ...nodeStyle("gray") },
    },
    {
      id: "3",
      data: {
        label: q3 ? q3.question_id + TEXTMAP.D4![q3.question_id] : "Loading...",
      },
      position: { x: 284.5, y: 268.5 },
      targetPosition: Position.Bottom,
      sourcePosition: Position.Right,
      style: { ...nodeStyle("gray") },
    },
    {
      id: "4",
      data: {
        label: q3 ? q3.question_id + TEXTMAP.D4![q3.question_id] : "Loading...",
      },
      position: { x: 284.5, y: 40.5 },
      targetPosition: Position.Left,
      sourcePosition: Position.Right,
      style: { ...nodeStyle("gray") },
    },
    {
      id: "5",
      data: {
        label: q4 ? q4.question_id + TEXTMAP.D4![q4.question_id] : "Loading...",
      },
      position: { x: 540.5, y: 341.5 },
      targetPosition: Position.Left,
      sourcePosition: Position.Right,
      style: { ...nodeStyle("gray") },
    },
    {
      id: "6",
      data: {
        label: q4 ? q4.question_id + TEXTMAP.D4![q4.question_id] : "Loading...",
      },
      position: { x: 540.5, y: 113.5 },
      targetPosition: Position.Left,
      sourcePosition: Position.Right,
      style: { ...nodeStyle("gray") },
    },

    {
      id: "7",
      data: {
        label: q5 ? q5.question_id + TEXTMAP.D4![q5.question_id] : "Loading...",
      },
      position: { x: 796.5, y: 406.5 },
      targetPosition: Position.Left,
      sourcePosition: Position.Right,
      style: { ...nodeStyle("gray") },
    },
    {
      id: "8",
      data: {
        label: q5 ? q5.question_id + TEXTMAP.D4![q5.question_id] : "Loading...",
      },
      position: { x: 796.5, y: 178.5 },
      targetPosition: Position.Left,
      sourcePosition: Position.Right,
      style: { ...nodeStyle("gray") },
    },

    {
      id: "9",
      data: { label: "Low risk" },
      position: { x: 1081.5, y: 64.5 },
      targetPosition: Position.Left,
      style: { ...nodeStyle("green") },
    },
    {
      id: "10",
      data: { label: "Some concerns" },
      position: { x: 1081.5, y: 292.5 },
      targetPosition: Position.Left,
      style: { ...nodeStyle("yellow") },
    },
    {
      id: "11",
      data: { label: "High risk" },
      position: { x: 1081.5, y: 611.5 },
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
      color: COLOR.GREEN,
    },
    label: "N/PN/NI",
    ...labelStyle(COLOR.GREEN, [
      {
        filter: ["N", "PN", "NI"],
        target: [q1?.response as RobAnswer],
      },
    ]),
    style: {
      ...strokeStyle("green"),
      ...dashedEdge([
        {
          filter: ["N", "PN", "NI"],
          target: [q1?.response as RobAnswer],
        },
      ]),
    },
  };
  const e1_11 = {
    id: "e1-11",
    source: "1",
    target: "11",
    type: "straight",
    markerEnd: {
      type: MarkerType.ArrowClosed,
      color: COLOR.RED,
    },
    label: "Y/PY",
    ...labelStyle(COLOR.RED, [
      {
        filter: ["Y", "PY"],
        target: [q1?.response as RobAnswer],
      },
    ]),
    style: {
      ...strokeStyle("red"),
      ...dashedEdge([
        {
          filter: ["Y", "PY"],
          target: [q1?.response as RobAnswer],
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
      color: COLOR.GRAY,
    },
    label: "NI",
    ...labelStyle(COLOR.GRAY, [
      {
        filter: ["NI"],
        target: [q2?.response as RobAnswer],
      },
    ]),
    style: {
      ...strokeStyle("gray"),
      ...dashedEdge([
        {
          filter: ["NI"],
          target: [q2?.response as RobAnswer],
        },
      ]),
    },
  };
  const e2_4 = {
    id: "e2-4",
    source: "2",
    target: "4",
    type: "straight",
    markerEnd: {
      type: MarkerType.ArrowClosed,
      color: COLOR.GREEN,
    },
    label: "N/PN",
    ...labelStyle(COLOR.GREEN, [
      {
        filter: ["N", "PN"],
        target: [q2?.response as RobAnswer],
      },
    ]),
    style: {
      ...strokeStyle("green"),
      ...dashedEdge([
        {
          filter: ["N", "PN"],
          target: [q2?.response as RobAnswer],
        },
      ]),
    },
  };
  const e2_11 = {
    id: "e2-11",
    source: "2",
    target: "11",
    type: "straight",
    markerEnd: {
      type: MarkerType.ArrowClosed,
      color: COLOR.RED,
    },
    label: "Y/PY",
    ...labelStyle(COLOR.RED, [
      {
        filter: ["Y", "PY"],
        target: [q2?.response as RobAnswer],
      },
    ]),
    style: {
      ...strokeStyle("red"),
      ...dashedEdge([
        {
          filter: ["Y", "PY"],
          target: [q2?.response as RobAnswer],
        },
      ]),
    },
  };
  const e3_5 = {
    id: "e3-5",
    source: "3",
    target: "5",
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
          filter: ["Y", "PY", "NI"],
          target: [q3?.response as RobAnswer],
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
            target: [q3?.response as RobAnswer],
          },
        ],
        e2_3.style.strokeDasharray === "5,5",
      ),
    },
  };
  const e3_10 = {
    id: "e3-10",
    source: "3",
    target: "10",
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
      e2_3.labelStyle.opacity === "0.3",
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
      color: COLOR.RED,
    },
    label: "Y/PY/NI",
    ...labelStyle(
      COLOR.RED,
      [
        {
          filter: ["Y", "PY", "NI"],
          target: [q3?.response as RobAnswer],
        },
      ],
      e2_4.labelStyle.opacity === "0.3",
    ),
    style: {
      ...strokeStyle("red"),
      ...dashedEdge(
        [
          {
            filter: ["Y", "PY", "NI"],
            target: [q3?.response as RobAnswer],
          },
        ],
        e2_4.style.strokeDasharray === "5,5",
      ),
    },
  };
  const e4_9 = {
    id: "e4-9",
    source: "4",
    target: "9",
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
      e2_4.labelStyle.opacity === "0.3",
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
        e2_4.style.strokeDasharray === "5,5",
      ),
    },
  };
  const e5_7 = {
    id: "e5-7",
    source: "5",
    target: "7",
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
      e3_5.labelStyle.opacity === "0.3",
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
        e3_5.style.strokeDasharray === "5,5",
      ),
    },
  };
  const e5_10 = {
    id: "e5-10",
    source: "5",
    target: "10",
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
      e3_5.labelStyle.opacity === "0.3",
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
        e3_5.style.strokeDasharray === "5,5",
      ),
    },
  };
  const e6_8 = {
    id: "e6-8",
    source: "6",
    target: "8",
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
      e4_6.labelStyle.opacity === "0.3",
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
        e4_6.style.strokeDasharray === "5,5",
      ),
    },
  };
  const e6_9 = {
    id: "e6-9",
    source: "6",
    target: "9",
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
      e4_6.labelStyle.opacity === "0.3",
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
        e4_6.style.strokeDasharray === "5,5",
      ),
    },
  };
  const e7_10 = {
    id: "e7-10",
    source: "7",
    target: "10",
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
      e5_7.labelStyle.opacity === "0.3",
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
        e5_7.style.strokeDasharray === "5,5",
      ),
    },
  };
  const e7_11 = {
    id: "e7-11",
    source: "7",
    target: "11",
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
      e5_7.labelStyle.opacity === "0.3",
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
        e5_7.style.strokeDasharray === "5,5",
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
      e6_8.labelStyle.opacity === "0.3",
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
        e6_8.style.strokeDasharray === "5,5",
      ),
    },
  };

  const e8_11 = {
    id: "e8-11",
    source: "8",
    target: "11",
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
      e6_8.labelStyle.opacity === "0.3",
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
        e6_8.style.strokeDasharray === "5,5",
      ),
    },
  };

  initialEdges.push(
    ...[
      e1_2,
      e1_11,
      e2_3,
      e2_4,
      e2_11,
      e3_5,
      e3_10,
      e4_6,
      e4_9,
      e5_7,
      e5_10,
      e6_8,
      e6_9,
      e7_10,
      e7_11,
      e8_9,
      e8_11,
    ],
  );
  return { initialNodes, initialEdges };
};

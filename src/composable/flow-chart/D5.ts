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

export const D5 = (element: Domain) => {
  const q1 = element.signaling_questions?.[0];
  const q2 = element.signaling_questions?.[1];
  const q3 = element.signaling_questions?.[2];
  const initialNodes = [
    {
      id: "1",
      data: {
        label: q1 ? q1.question_id + TEXTMAP.D5![q1.question_id] : "Loading...",
      },
      position: { x: 579, y: 78 },
      sourcePosition: Position.Right,
      targetPosition: Position.Left,
      style: { ...nodeStyle("gray") },
    },
    {
      id: "2",
      data: {
        label:
          q2 && q3
            ? "Result selected from...\n\n" +
              q2.question_id +
              TEXTMAP.D5![q2.question_id] +
              "\n\n" +
              q3.question_id +
              TEXTMAP.D5![q3.question_id]
            : "Loading...",
      },
      position: { x: 97, y: 212 },
      sourcePosition: Position.Right,
      targetPosition: Position.Bottom,
      style: { ...nodeStyle("gray") },
    },

    {
      id: "3",
      data: { label: "Low risk" },
      position: { x: 1013, y: 90 },
      targetPosition: Position.Left,
      style: { ...nodeStyle("green") },
    },
    {
      id: "4",
      data: { label: "Some concerns" },
      position: { x: 1013, y: 272 },
      targetPosition: Position.Left,
      style: { ...nodeStyle("yellow") },
    },
    {
      id: "5",
      data: { label: "High risk" },
      position: { x: 1013, y: 454 },
      targetPosition: Position.Left,
      style: { ...nodeStyle("red") },
    },
  ];

  const initialEdges = [];

  const e2_1 = {
    id: "e2-1",
    source: "2",
    target: "1",
    type: "straight",
    markerEnd: {
      type: MarkerType.ArrowClosed,
      color: COLOR.GREEN,
    },
    label: "Both N/PN",
    ...labelStyle(COLOR.GREEN, [
      {
        filter: ["N", "PN"],
        target: [q2?.response as RobAnswer, q3?.response as RobAnswer],
        plural: "Both",
      },
    ]),
    style: {
      ...strokeStyle("green"),
      ...dashedEdge([
        {
          filter: ["N", "PN"],
          target: [q2?.response as RobAnswer, q3?.response as RobAnswer],
          plural: "Both",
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
      color: COLOR.GRAY,
    },
    label: "At least one NI, but neither Y/PY",
    ...labelStyle(
      COLOR.GRAY,
      [
        {
          filter: ["NI"],
          target: [q2?.response as RobAnswer, q3?.response as RobAnswer],
        },
      ],
      q2?.response === "Y" || q2?.response === "PY",
    ),
    style: {
      ...strokeStyle("gray"),
      ...dashedEdge([
        {
          filter: ["NI"],
          target: [q2?.response as RobAnswer, q3?.response as RobAnswer],
        },
      ]),
    },
  };
  const e2_5 = {
    id: "e2-5",
    source: "2",
    target: "5",
    type: "straight",
    markerEnd: {
      type: MarkerType.ArrowClosed,
      color: COLOR.RED,
    },
    label: "Either Y/PY",
    ...labelStyle(COLOR.RED, [
      {
        filter: ["Y", "PY"],
        target: [q2?.response as RobAnswer, q3?.response as RobAnswer],
        plural: "Either",
      },
    ]),
    style: {
      ...strokeStyle("red"),
      ...dashedEdge([
        {
          filter: ["Y", "PY"],
          target: [q2?.response as RobAnswer, q3?.response as RobAnswer],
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
    label: "Y/PY",
    ...labelStyle(
      COLOR.GREEN,
      [
        {
          filter: ["Y", "PY"],
          target: [q1?.response as RobAnswer],
        },
      ],
      e2_1.labelStyle.opacity === "0.3",
    ),
    style: {
      ...strokeStyle("green"),
      ...dashedEdge(
        [
          {
            filter: ["Y", "PY"],
            target: [q1?.response as RobAnswer],
          },
        ],
        e2_1.style.strokeDasharray === "5,5",
      ),
    },
  };
  const e1_4 = {
    id: "e1-4",
    source: "1",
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
          target: [q1?.response as RobAnswer],
        },
      ],
      e2_1.labelStyle.opacity === "0.3",
    ),
    style: {
      ...strokeStyle("red"),
      ...dashedEdge(
        [
          {
            filter: ["N", "PN", "NI"],
            target: [q1?.response as RobAnswer],
          },
        ],
        e2_1.style.strokeDasharray === "5,5",
      ),
    },
  };

  initialEdges.push(...[e2_1, e2_4, e2_5, e1_3, e1_4]);
  return { initialNodes, initialEdges };
};

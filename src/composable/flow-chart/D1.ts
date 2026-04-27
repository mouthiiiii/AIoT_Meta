import { MarkerType, Position } from "@vue-flow/core";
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

const dashedEdge = (edges: { filter: RobAnswer[]; target: RobAnswer }[]) => {
  for (let i = 0; i < edges.length; i++) {
    const items = edges[i];

    if (items && items.target && !items.filter.includes(items.target)) {
      return {
        strokeDasharray: "5,5",
        opacity: "0.3",
      };
    } else {
      continue;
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
  edges: { filter: RobAnswer[]; target: RobAnswer }[],
) => {
  for (let i = 0; i < edges.length; i++) {
    const items = edges[i];

    if (items && items.target && !items.filter.includes(items.target)) {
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

export const D1 = (element: Domain) => {
  const q1 = element.signaling_questions?.[0];
  const q2 = element.signaling_questions?.[1];
  const q3 = element.signaling_questions?.[2];
  return {
    initialNodes: [
      {
        id: "1",
        data: {
          label: q1 ? q1.question_id + q1.question_text : "Loading...",
        },
        position: { x: 375, y: 51 },
        sourcePosition: Position.Right,
        targetPosition: Position.Left,
        style: { ...nodeStyle("gray") },
      },
      {
        id: "2",
        data: {
          label: q2 ? q2.question_id + q2.question_text : "Loading...",
        },
        position: { x: 15, y: 259 },
        sourcePosition: Position.Right,
        style: { ...nodeStyle("gray") },
      },
      {
        id: "3",
        data: {
          label: q3 ? q3.question_id + q3.question_text : "Loading...",
        },
        position: { x: 735, y: 51 },
        targetPosition: Position.Left,
        sourcePosition: Position.Right,
        style: { ...nodeStyle("gray") },
      },
      {
        id: "4",
        data: {
          label: q3 ? q3.question_id + q3.question_text : "Loading...",
        },
        position: { x: 735, y: 259 },
        targetPosition: Position.Left,
        sourcePosition: Position.Right,
        style: { ...nodeStyle("gray") },
      },
      {
        id: "5",
        data: { label: "Low risk" },
        position: { x: 1095, y: 63 },
        targetPosition: Position.Left,
        style: { ...nodeStyle("green") },
      },
      {
        id: "6",
        data: { label: "Some concerns" },
        position: { x: 1095, y: 271 },
        targetPosition: Position.Left,
        style: { ...nodeStyle("yellow") },
      },
      {
        id: "7",
        data: { label: "High risk" },
        position: { x: 1095, y: 481 },
        targetPosition: Position.Left,
        style: { ...nodeStyle("red") },
      },
    ],
    initialEdges: [
      {
        id: "e2-1",
        source: "2",
        target: "1",
        type: "straight",
        markerEnd: {
          type: MarkerType.ArrowClosed,
          color: COLOR.GREEN,
        },
        label: "Y/PY",
        ...labelStyle(COLOR.GREEN, [
          {
            filter: ["Y", "PY"],
            target: q2?.response as RobAnswer,
          },
        ]),
        style: {
          ...strokeStyle("green"),
          ...dashedEdge([
            {
              filter: ["Y", "PY"],
              target: q2?.response as RobAnswer,
            },
          ]),
        },
      },
      {
        id: "e1-3",
        source: "1",
        target: "3",
        type: "straight",
        label: "Y/PY/NI",
        markerEnd: {
          type: MarkerType.ArrowClosed,
          color: COLOR.GREEN,
        },
        ...labelStyle(COLOR.GREEN, [
          {
            filter: ["Y", "PY"],
            target: q2?.response as RobAnswer,
          },
          {
            filter: ["Y", "PY", "NI"],
            target: q1?.response as RobAnswer,
          },
        ]),
        style: {
          ...strokeStyle("green"),
          ...dashedEdge([
            {
              filter: ["Y", "PY"],
              target: q2?.response as RobAnswer,
            },
            {
              filter: ["Y", "PY", "NI"],
              target: q1?.response as RobAnswer,
            },
          ]),
        },
      },
      {
        id: "e3-5",
        source: "3",
        target: "5",
        type: "straight",
        label: "N/PN/NI",
        markerEnd: {
          type: MarkerType.ArrowClosed,
          color: COLOR.GREEN,
        },
        ...labelStyle(COLOR.GREEN, [
          {
            filter: ["Y", "PY"],
            target: q2?.response as RobAnswer,
          },
          {
            filter: ["Y", "PY", "NI"],
            target: q1?.response as RobAnswer,
          },
          {
            filter: ["N", "PN", "NI"],
            target: q3?.response as RobAnswer,
          },
        ]),
        style: {
          ...strokeStyle("green"),
          ...dashedEdge([
            {
              filter: ["Y", "PY"],
              target: q2?.response as RobAnswer,
            },
            {
              filter: ["Y", "PY", "NI"],
              target: q1?.response as RobAnswer,
            },
            {
              filter: ["N", "PN", "NI"],
              target: q3?.response as RobAnswer,
            },
          ]),
        },
      },
      {
        id: "e4-6",
        source: "4",
        target: "6",
        type: "straight",
        label: "N/PN/NI",
        markerEnd: {
          type: MarkerType.ArrowClosed,
          color: COLOR.GREEN,
        },
        ...labelStyle(COLOR.GREEN, [
          { filter: ["NI"], target: q2?.response as RobAnswer },
          {
            filter: ["N", "PN", "NI"],
            target: q3?.response as RobAnswer,
          },
        ]),
        style: {
          ...strokeStyle("green"),
          ...dashedEdge([
            { filter: ["NI"], target: q2?.response as RobAnswer },
            {
              filter: ["N", "PN", "NI"],
              target: q3?.response as RobAnswer,
            },
          ]),
        },
      },
      {
        id: "e1-6",
        source: "1",
        target: "6",
        type: "straight",
        label: "N/PN",
        markerEnd: {
          type: MarkerType.ArrowClosed,
          color: COLOR.RED,
        },
        ...labelStyle(COLOR.RED, [
          {
            filter: ["Y", "PY"],
            target: q2?.response as RobAnswer,
          },
          {
            filter: ["N", "PN"],
            target: q1?.response as RobAnswer,
          },
        ]),
        style: {
          ...strokeStyle("red"),
          ...dashedEdge([
            {
              filter: ["Y", "PY"],
              target: q2?.response as RobAnswer,
            },
            {
              filter: ["N", "PN"],
              target: q1?.response as RobAnswer,
            },
          ]),
        },
      },
      {
        id: "e3-6",
        source: "3",
        target: "6",
        type: "straight",
        label: "Y/PY",
        markerEnd: {
          type: MarkerType.ArrowClosed,
          color: COLOR.RED,
        },
        ...labelStyle(COLOR.RED, [
          {
            filter: ["Y", "PY"],
            target: q2?.response as RobAnswer,
          },
          {
            filter: ["Y", "PY", "NI"],
            target: q1?.response as RobAnswer,
          },
          {
            filter: ["Y", "PY"],
            target: q3?.response as RobAnswer,
          },
        ]),
        style: {
          ...strokeStyle("red"),
          ...dashedEdge([
            {
              filter: ["Y", "PY"],
              target: q2?.response as RobAnswer,
            },
            {
              filter: ["Y", "PY", "NI"],
              target: q1?.response as RobAnswer,
            },
            {
              filter: ["Y", "PY"],
              target: q3?.response as RobAnswer,
            },
          ]),
        },
      },
      {
        id: "e2-7",
        source: "2",
        target: "7",
        type: "straight",
        label: "N/PN",
        markerEnd: {
          type: MarkerType.ArrowClosed,
          color: COLOR.RED,
        },
        ...labelStyle(COLOR.RED, [
          {
            filter: ["N", "PN"],
            target: q2?.response as RobAnswer,
          },
        ]),
        style: {
          ...strokeStyle("red"),
          ...dashedEdge([
            {
              filter: ["N", "PN"],
              target: q2?.response as RobAnswer,
            },
          ]),
        },
      },
      {
        id: "e4-7",
        source: "4",
        target: "7",
        type: "straight",
        label: "Y/PY",
        markerEnd: {
          type: MarkerType.ArrowClosed,
          color: COLOR.RED,
        },
        ...labelStyle(COLOR.RED, [
          { filter: ["NI"], target: q2?.response as RobAnswer },
          {
            filter: ["Y", "PY"],
            target: q3?.response as RobAnswer,
          },
        ]),
        style: {
          ...strokeStyle("red"),
          ...dashedEdge([
            { filter: ["NI"], target: q2?.response as RobAnswer },
            {
              filter: ["Y", "PY"],
              target: q3?.response as RobAnswer,
            },
          ]),
        },
      },
      {
        id: "e2-4",
        source: "2",
        target: "4",
        type: "straight",
        label: "NI",
        markerEnd: {
          type: MarkerType.ArrowClosed,
          color: COLOR.GRAY,
        },
        ...labelStyle(COLOR.GRAY, [
          { filter: ["NI"], target: q2?.response as RobAnswer },
        ]),
        style: {
          ...strokeStyle("gray"),
          ...dashedEdge([
            { filter: ["NI"], target: q2?.response as RobAnswer },
          ]),
        },
      },
    ],
  };
};

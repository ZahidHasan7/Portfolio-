// Drawing coordinates for the systems map. Two layouts share the same data:
// a wide sheet for tablets and up, and a single column for phones.
// Paths use only M/H/V commands so their length can be computed exactly.

const NODE = { w: 160, h: 58 };

export const MAP_LAYOUTS = {
  wide: {
    viewBox: "0 0 640 340",
    node: NODE,
    nodes: {
      retrieval: { x: 20, y: 141 },
      agents: { x: 240, y: 30 },
      evaluation: { x: 240, y: 252 },
      apps: { x: 460, y: 30 },
      speech: { x: 460, y: 252 },
    },
    edges: {
      "retrieval-agents": { d: "M180,160 H210 V59 H240", callout: [210, 110] },
      "retrieval-evaluation": { d: "M180,180 H210 V281 H240", callout: [210, 230] },
      "retrieval-apps": { d: "M100,141 V12 H540 V30", callout: [320, 12] },
      "agents-apps": { d: "M400,59 H460", callout: [430, 59] },
      "agents-evaluation": { d: "M320,88 V252", callout: [320, 170] },
      "speech-evaluation": { d: "M460,281 H400", callout: [430, 281] },
      "speech-apps": { d: "M540,252 V88", callout: [540, 170] },
    },
  },
  narrow: {
    viewBox: "0 0 340 540",
    node: { w: 200, h: 58 },
    nodes: {
      retrieval: { x: 70, y: 20 },
      agents: { x: 70, y: 125 },
      evaluation: { x: 70, y: 230 },
      speech: { x: 70, y: 335 },
      apps: { x: 70, y: 440 },
    },
    edges: {
      "retrieval-agents": { d: "M170,78 V125", callout: [170, 101] },
      "agents-evaluation": { d: "M170,183 V230", callout: [170, 206] },
      "speech-evaluation": { d: "M170,335 V288", callout: [170, 311] },
      "speech-apps": { d: "M170,393 V440", callout: [170, 416] },
      "retrieval-evaluation": { d: "M70,49 H40 V259 H70", callout: [40, 154] },
      "retrieval-apps": { d: "M270,39 H318 V479 H270", callout: [318, 259] },
      "agents-apps": { d: "M270,164 H296 V459 H270", callout: [296, 311] },
    },
  },
};

/** Length of an M/H/V path, used to trace wires with stroke-dashoffset. */
export function pathLength(d = "") {
  const tokens = d.trim().split(/\s+/);
  let x = 0;
  let y = 0;
  let length = 0;
  for (const token of tokens) {
    const command = token[0];
    const values = token.slice(1).split(",").map(Number);
    if (command === "M") {
      [x, y] = values;
    } else if (command === "H") {
      length += Math.abs(values[0] - x);
      x = values[0];
    } else if (command === "V") {
      length += Math.abs(values[0] - y);
      y = values[0];
    }
  }
  return length;
}

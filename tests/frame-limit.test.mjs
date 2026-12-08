import test from "node:test";
import assert from "node:assert/strict";

import { createFrameGate } from "../frame-limit.mjs";

test("caps a 300Hz render stream at 120 frames per second", () => {
  const shouldRender = createFrameGate(120);
  let renderedFrames = 0;

  for (let frame = 0; frame < 300; frame++) {
    if (shouldRender(frame * (1000 / 300))) renderedFrames++;
  }

  assert.equal(renderedFrames, 120);
});

test("keeps every frame when the display runs at 60Hz", () => {
  const shouldRender = createFrameGate(120);
  let renderedFrames = 0;

  for (let frame = 0; frame < 60; frame++) {
    if (shouldRender(frame * (1000 / 60))) renderedFrames++;
  }

  assert.equal(renderedFrames, 60);
});

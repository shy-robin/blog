import assert from "node:assert/strict";
import { test } from "node:test";
import {
  createChimeMotion,
  pullChime,
  stepChime,
} from "../src/lib/chime-motion";

function seeded(seed: number) {
  let state = seed;
  return () => {
    state = (state * 1664525 + 1013904223) % 4294967296;
    return state / 4294967296;
  };
}

test("the chime sways within small limits without settling into a fixed rhythm", () => {
  const motion = createChimeMotion();
  const random = seeded(7);
  let peakCord = 0;
  let peakBell = 0;
  const samples: number[] = [];
  for (let frame = 0; frame < 60 * 60; frame++) {
    stepChime(motion, 1 / 60, random);
    peakCord = Math.max(peakCord, Math.abs(motion.cord));
    peakBell = Math.max(peakBell, Math.abs(motion.bell));
    if (frame % 6 === 0) samples.push(motion.cord);
  }
  assert.ok(peakCord <= 0.07 + 1e-9);
  assert.ok(peakBell <= 0.14 + 1e-9);
  assert.ok(peakCord > 0.01, "the cord should visibly move");
  assert.ok(peakBell > 0.01, "the bell should visibly move");
  const mean = samples.reduce((sum, value) => sum + value, 0) / samples.length;
  const variance =
    samples.reduce((sum, value) => sum + (value - mean) ** 2, 0) /
    samples.length;
  assert.ok(Math.sqrt(variance) > 0.005);
});

test("pulling the chime sets the bell swinging", () => {
  const motion = createChimeMotion();
  pullChime(motion);
  stepChime(motion, 1 / 60, () => 0.5);
  assert.ok(Math.abs(motion.bell) > 0);
});

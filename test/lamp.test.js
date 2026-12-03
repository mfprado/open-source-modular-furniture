import { test } from 'node:test';
import assert from 'node:assert/strict';
import { computeLamp, lampRows, lampSteps, LAMP_DEFAULTS, LEG_STICKOUT, RAIL_OVERHANG, SUPPORT } from '../src/lamp.js';

test('defaults: 200 x 200 lamp, 190 mm paper on 100 mm legs, 350 mm tall', () => {
  const d = computeLamp({});
  assert.equal(d.kind, 'lamp');
  assert.deepEqual(d.input, { ...LAMP_DEFAULTS, height: 350 });
  // The paper height is its own setting; the whole lamp is the legs, the paper and 60 mm: the paper stops 15 mm clear of the rail rods, top and bottom (30 mm each from the rail axes)
  assert.equal(d.shade, 190);
  assert.equal(d.legLength, 350 + LEG_STICKOUT);
  assert.equal(d.railW, 200 + 2 * RAIL_OVERHANG);
  assert.equal(d.railD, 200 + 2 * RAIL_OVERHANG);
  // inverted clamps: the rod passes through the lamp's centre, tilted a little off the diagonal
  assert.ok(d.diagTilt > 0 && d.diagTilt < 0.2);
  assert.equal(d.diagLength, Math.round(Math.hypot(200, 200) * Math.cos(d.diagTilt) + 2 * RAIL_OVERHANG));
  assert.equal(d.warnings.length, 0);
});

test('parts count: 4 legs, 8 rails, a diagonal rod, 18 clamps, 4 feet, 2 shaft supports, 1 sheet of paper, 1 light', () => {
  const d = computeLamp({});
  const qty = (role) => d.parts.cuts.filter((c) => c.role.startsWith(role)).reduce((s, c) => s + c.qty, 0);
  assert.equal(qty('Leg'), 4);
  assert.equal(qty('Width rail') + qty('Depth rail'), 8);
  assert.equal(qty('Diagonal rod'), 1);
  // every rail end is clamped to a leg (2 frames x 4 rails x 2 ends), plus 2 for the diagonal rod
  assert.equal(d.parts.clamps, 18);
  // no prices: cost depends on the country, so the site does no cost calculation
  assert.equal(d.parts.clampCost, undefined);
  assert.equal(d.parts.feet, 4);
  assert.ok(d.parts.paper);
  assert.equal(d.parts.supports, 2);
  const rows = lampRows(d);
  assert.equal(rows.find((r) => r[0] === 'Rechargeable touch light')[2], 1);
  assert.equal(rows.find((r) => r[0] === 'Shaft support SK6')[2], 2);
  assert.equal(rows.find((r) => r[0] === 'Cross clamp (90°)')[2], 18);
});

test('width and depth set the rails and the sheet of paper', () => {
  const d = computeLamp({ width: 300, depth: 150 });
  const len = (role) => d.parts.cuts.find((c) => c.role.startsWith(role)).length;
  assert.equal(len('Width rail'), 300 + 2 * RAIL_OVERHANG);
  assert.equal(len('Depth rail'), 150 + 2 * RAIL_OVERHANG);
  assert.equal(len('Diagonal rod'), d.diagLength);
  // one sheet round the legs: 2 x (300 + 150) + a circle of Ø6 (18.8) + the 10 mm glued overlap
  assert.equal(d.parts.paper.length, 929);
  assert.equal(d.parts.paper.height, d.shade);
});

test('paper height and leg height are set apart; the lamp height follows from both', () => {
  const tall = computeLamp({ paperHeight: 290 });
  assert.equal(tall.shade, 290);
  assert.equal(tall.input.height, 450);
  assert.equal(tall.legLength, 470);
  // shorter legs lower the lamp but leave the paper as it is
  const low = computeLamp({ legHeight: 50 });
  assert.equal(low.shade, 190);
  assert.equal(low.input.height, 300);
  assert.equal(low.legLength, 320);
});

test('warns when the shade is shorter than the light', () => {
  const d = computeLamp({ paperHeight: 40 });
  assert.equal(d.shade, 40);
  assert.equal(d.warnings.length, 1);
  assert.match(d.warnings[0], /40 mm tall/);
});

test('rail overhang and leg stick-out are settings', () => {
  const d = computeLamp({ railOverhang: 25, legStickout: 40 });
  assert.equal(d.railW, 200 + 2 * 25);
  assert.equal(d.legLength, d.input.height + 40);
  assert.equal(d.input.height, 350);
  assert.equal(d.shade, 190);
});

test('the paper starts no higher than the underside of the light, so it hides the light', () => {
  const d = computeLamp({});
  assert.ok(d.paperLift <= 2 * d.sec + SUPPORT.axisHeight);
  assert.equal(d.warnings.length, 0);
});

test('a paper height of 0 is an error', () => {
  assert.throws(() => computeLamp({ paperHeight: 0 }), /paper height must be more than 0/);
});

// scene.js needs the browser (three.js from a CDN), so its lampStepTags can't run here.
// Keep this count in step with it: one picture per written step.
test('the build has 8 steps', () => {
  assert.equal(lampSteps(computeLamp({})).length, 8);
});

test('the paper goes on last, after the top frame and before charging', () => {
  const steps = lampSteps(computeLamp({}));
  assert.match(steps[5], /top frame/);
  assert.match(steps[6], /^Last, wrap the paper/);
  assert.match(steps[7], /^Charge the light/);
});

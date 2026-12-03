// Geometry and bill of materials for the clamp lamp (design brief: docs/designs/clamp-lamp.md):
// a paper shade held between two square rod frames, four rod legs on feet, and a rechargeable
// light resting on a diagonal rod in the bottom frame. Ø6 rods joined with 90° cross clamps.
// All units mm. Layout: x along the width, z front to back, y up.

import { CLAMPS, FLANGES } from './calc.js';

export const LAMP_DEFAULTS = {
  width: 200, // shade width: leg centre to leg centre (designer: 200 x 200 x 350 lamp)
  depth: 200,
  paperHeight: 190, // the paper sheet's height, set apart from the legs (designer, 2026-12-03)
  legHeight: 100, // floor to the bottom frame (proposed, to confirm with the designer)
  // the whole lamp's height (floor to the top frame's upper rail) is worked out: 350 at these defaults
  railOverhang: 10, // how far each rail sticks out past its clamps (RAIL_OVERHANG below)
  legStickout: 20, // how far the legs stick up past the top frame's upper rail (LEG_STICKOUT)
};

export const ROD = 6; // Ø6 mm rods (designer: rods under 8 mm)

// Cross clamp: Generic "Aluminum Shaft Cross Clamp, 90 Degree Rod Connector Block", size
// 6x6 MM (single screw), Amazon UK B0HFZRMNVT, read 2026-12-03. The listing
// gives no body size, so the 3D model borrows the Rod shelf's estimate for a 6 mm clamp
// (CLAMPS[6]). Measure a real clamp and replace it.
export const CLAMP = CLAMPS[ROD];

// Feet are not chosen yet. The photo shows a round foot under each leg, so the model and
// the parts list use the Rod shelf's Ø6 flange coupling as a stand-in.
export const FOOT = FLANGES[ROD];

// Light: Lumoia rechargeable magnetic touch night light, 5D x 10W x 1H cm, Amazon UK
// B0GT4VFK1C, read 2026-12-03. Which way round it hangs on the rod is not on the listing.
export const LIGHT = { diameter: 100, thickness: 10 }; // round disc (designer, 2026-12-03); the listing's 10W is read as the diameter, to measure

// Shaft supports to carry the light: sourcing map "SK6 Aluminum Linear Rod Rail Shaft Support
// 6 mm ID 2Pcs" (Amazon UK B0F7KBVYQR, pack of 2 with an M4 hex key), read 2026-12-03: bore
// 6 mm, mounting hole Ø5.5 mm, hole centre height 20 mm. The listing text gives no base size, so
// across (the base's long side, across the rod), along (its thickness along the rod) and plate
// (the base plate's thickness) are estimates from the photo; measure a real one.
// Two of them go on the diagonal rod upside down; their flat bases make the platform the light
// is glued to (designer, 2026-12-03). The 50 mm between them is my choice.
export const SUPPORT = { bore: 6, axisHeight: 20, across: 32, along: 21, plate: 6, pack: 2 };
export const SUPPORT_SPACING = 50;

// Read off the designer's photo, not from any listing: rails stick out past the corner
// clamps, and the legs stick up past the top frame. To confirm with the designer.
export const RAIL_OVERHANG = 10;
export const LEG_STICKOUT = 20;

// One diagonal rod joins two opposite legs inside the bottom frame, a clamp on each, above the bottom frame's rails, and the
// light sits on it (designer, 2026-12-03). The clamps grip the rod offset from the legs by
// `reach`, one on each side (the second clamp inverted), so the rod crosses the lamp's centre.

// The shade is one sheet of paper wrapped around the four legs, outside them and touching,
// pulled tight and glued at one seam (designer's third photo, 2026-12-03). The overlap at the
// seam is a guess to confirm.
export const GLUE_OVERLAP = 10;
export const PAPER_GAP = 15; // from the paper's edges to the nearest horizontal rods: at least 1 cm,
// and the paper must touch none of them (designer, 2026-12-03); 15 mm is my choice

const MIN_SHADE = LIGHT.diameter; // a shade shorter than the light itself looks wrong

const mm = (v) => Math.round(v);

export function computeLamp(input) {
  const q = { ...LAMP_DEFAULTS, ...input };
  const W = Number(q.width);
  const D = Number(q.depth);
  const P = Number(q.paperHeight);
  const L = Number(q.legHeight);
  const overhang = Number(q.railOverhang);
  const stickout = Number(q.legStickout);

  const sec = CLAMP.section;
  const reach = CLAMP.len - CLAMP.section; // from the leg's axis to the rail's axis
  // The two rails at a corner cannot share a height: the width rail sits one clamp above the
  // depth rail.
  // The paper stops clear of the horizontal rods (PAPER_GAP): its lower edge is that far above
  // the bottom frame's upper rail rods and its upper edge that far below the top frame's lower
  // rail rods. That also keeps every clamp clear of it.
  // The paper's lower edge (paperLift) must not be higher than the underside of the light, so
  // the paper hides it from the side (designer, 2026-12-03): the light's underside is 2 clamps
  // plus the support height above the leg height, and a test keeps paperLift below it.
  const paperLift = sec + ROD / 2 + PAPER_GAP; // from the leg height up to the paper's lower edge
  if (!(P > 0)) throw new Error('The paper height must be more than 0 mm.');
  const shade = P;
  // the lamp's height follows from the legs, the paper and the clear space above and below it
  const H = mm(L + 2 * paperLift + P);
  q.height = H;

  const legLength = mm(H + stickout);
  const railW = mm(W + 2 * overhang);
  const railD = mm(D + 2 * overhang);
  // the diagonal rod: leg to opposite leg, sticking out past its clamps like the rails
  // The two clamps sit on opposite sides of their legs (the second one inverted), so the rod
  // crosses the middle of the lamp, tilted by diagTilt off the diagonal; the light then centres.
  const dl = Math.hypot(W, D);
  const diagTilt = Math.asin(Math.min(1, (2 * reach) / dl));
  const diagLength = mm(dl * Math.cos(diagTilt) + 2 * overhang);

  const cuts = [
    { role: 'Leg', length: legLength, qty: 4 },
    { role: 'Width rail, top and bottom frame', length: railW, qty: 4 },
    { role: 'Depth rail, top and bottom frame', length: railD, qty: 4 },
    { role: 'Diagonal rod for the light', length: diagLength, qty: 1 },
  ];
  // Every rail end is clamped to a leg: 4 rails x 2 ends in each of the two frames, plus one
  // clamp at each end of the diagonal rod.
  const clamps = 2 * 4 * 2 + 2;

  const warnings = [];
  if (shade < MIN_SHADE)
    warnings.push(`The shade is only ${mm(shade)} mm tall, shorter than the ${LIGHT.diameter} mm light. Make the paper taller.`);

  return {
    kind: 'lamp',
    input: q,
    d: ROD,
    sec,
    reach,
    shade: mm(shade),
    paperLift,
    legLength,
    railW,
    railD,
    diagLength,
    diagTilt,
    warnings,
    parts: {
      cuts,
      rodTotal: cuts.reduce((s, c) => s + c.length * c.qty, 0),
      clamps,
      feet: 4,
      supports: 2,
      // one sheet around the legs: the perimeter of the leg rectangle pushed out by the rod's
      // radius (2 x (W + D) plus a full circle of that radius), plus the glued overlap
      paper: { length: mm(2 * (W + D) + Math.PI * ROD + GLUE_OVERLAP), height: mm(shade) },
    },
  };
}

export function lampRows({ parts, d }) {
  return [
    ...parts.cuts.map((c) => [`Ø${d} mm rod`, `${c.length} mm · ${c.role}`, c.qty]),
    ['Cross clamp (90°)', `6x6 mm, single screw, Generic (Amazon UK B0HFZRMNVT)`, parts.clamps],
    ['Shaft support SK6', `6 mm bore, sourcing map, pack of ${SUPPORT.pack} with M4 hex key (Amazon UK B0F7KBVYQR), fitted upside down`, parts.supports],
    ['Foot', `Not chosen yet; drawn as a Ø${d} flange coupling`, parts.feet],
    ['Paper shade', `${parts.paper.length} × ${parts.paper.height} mm, one sheet of paper or paper board, wrapped round the legs`, 1],
    ['Glue', 'For the paper seam and for the light on the supports; type not chosen yet', 1],
    ['Rechargeable touch light', `Lumoia magnetic night light, Ø${LIGHT.diameter} × ${LIGHT.thickness} mm round, USB charging (Amazon UK B0GT4VFK1C)`, 1],
  ];
}

// The build in the order of the design brief. scene.js draws each step from lampStepTags,
// which must stay parallel.
export function lampSteps(d) {
  const { legLength, railW, railD, diagLength, shade, input, parts } = d;
  return [
    `Cut 4 legs (${legLength} mm), 4 width rails (${railW} mm), 4 depth rails (${railD} mm) and a diagonal rod (${diagLength} mm) from Ø${d.d} mm rod.`,
    `Stand each leg in a foot.`,
    `Clamp the bottom frame to the legs, ${input.legHeight} mm above the floor: at each corner a depth rail on a clamp, and a width rail on a clamp one clamp higher. That is 8 clamps.`,
    `Slide the 2 shaft supports onto the diagonal rod upside down, so their flat bases face up, ${SUPPORT_SPACING} mm apart and centred, and lock them with their screws. Then clamp the rod to two opposite legs, a clamp on each, one clamp height above the bottom frame’s upper rails, so it lies over the horizontal rods and runs inside the frame from corner to corner. That is 2 clamps.`,
    `Glue the light on top of the two bases, in the middle, centred on the rod.`,
    `Clamp the top frame to the legs the same way, with its width rails at ${input.height} mm. That is 8 more clamps.`,
    `Last, wrap the paper (one sheet, ${parts.paper.length} × ${shade} mm) round the four legs between the two frames, outside them and touching, ${PAPER_GAP} mm above the bottom rails and ${PAPER_GAP} mm below the top rails. Pull it tight so it is stretched from leg to leg, and glue the two ends together with a ${GLUE_OVERLAP} mm overlap.`,
    'Charge the light by USB, then touch it to switch it on.',
  ];
}

// A few numbers for the top of the Your build panel: [label, value].
export function lampKeys(d) {
  return [
    ['Height', `${d.input.height} mm`],
    ['Shade', `${d.input.width} × ${d.input.depth} × ${d.shade} mm`],
    ['Clamps', `${d.parts.clamps}`],
  ];
}

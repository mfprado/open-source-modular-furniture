// What each part in the 3D model is, for the info box that opens when you click it.
// Matched on the part name the model gives each object (userData.part).

// Links go to an Amazon UK search (DIY department) rather than one shop, since equivalent
// parts are sold under many brands. Plain product names find more than part codes.
const amazon = (q) => `https://www.amazon.co.uk/s?k=${encodeURIComponent(q)}&i=diy`;
const series = (n) => n.match(/\d{4}/)?.[0] ?? '';

const PARTS = [
  // clamp lamp: listed first; names start with Ø6 or 6x6 so the Rod shelf's parts don't match
  { match: /^Leg Ø6/, title: (n) => n, shot: 'rod', search: () => 'chrome optical shaft 6 mm', text: 'Ø6 mm rod standing in a foot, with a cross clamp for each of the two rails at its corner. It sticks up a little past the top frame.' },
  { match: /^(Width|Depth) rail Ø6/, title: (n) => n, shot: 'rod', search: () => 'chrome optical shaft 6 mm', text: 'Ø6 mm rod held by a cross clamp at each end. Width rails run left to right, depth rails front to back; each sticks out a little past its clamps.' },
  { match: /^Diagonal rod Ø6/, title: (n) => n, shot: 'rod', search: () => 'chrome optical shaft 6 mm', text: 'Ø6 mm rod inside the bottom frame from one corner leg to the opposite one, held by a cross clamp on each, one clamp height above the frame’s upper rails, so it lies over the horizontal rods. The light rests on it and shines up inside the shade.' },
  { match: /^Cross clamp 6x6/, title: () => 'Cross clamp, 6x6 mm', shot: 'clamp', search: () => '6mm aluminum shaft cross clamp 90 degree rod connector', text: 'Aluminium block with two Ø6 bores at 90°, each with a socket screw. Generic listing on Amazon UK (B0HFZRMNVT), size 6x6 MM single screw. Its body size is not on the listing, so the model uses an estimate.' },
  { match: /^Shaft support SK6/, title: () => 'Shaft support SK6', shot: 'support', search: () => 'SK6 shaft support 6mm sourcing map', text: 'Aluminium block with a 6 mm bore and a pinch screw, mounting hole Ø5.5, hole centre height 20 mm. Two go on the diagonal rod upside down; their flat bases make the platform the light is glued to. Base size is an estimate until measured.' },
  { match: /^Foot$/, title: () => 'Foot', shot: 'foot', search: () => 'flange coupling 6 mm', text: 'Round foot that a leg stands in. Not chosen yet: drawn as a Ø6 flange coupling, the one the Rod shelf uses.' },
  { match: /^Paper shade/, title: (n) => n, text: 'One sheet of origami paper (or paper board), wrapped round the four legs, outside them and touching, pulled tight so it is stretched from leg to leg, and glued at one seam. Its edges stop 15 mm clear of the horizontal rods, top and bottom, so it touches none of them. The dotted line on the front face marks the glued seam.' },
  { match: /^Rechargeable touch light/, title: () => 'Rechargeable touch light', shot: 'light', search: () => 'Lumoia rechargeable night light magnetic touch', text: 'Lumoia magnetic LED night light, a round disc, Ø100 × 10 mm. Touch to switch on and dim, 3 colour modes, USB charging. It is glued on the two shaft supports (upside down on the diagonal rod at the bottom) and shines up into the shade.' },
  // coffee table (CPlot): listed first so its 1" parts don't fall into the desk's entries
  {
    match: /^(Leg|Top rail|Bottom rail|Middle rail) 1" 10-series/,
    title: (n) => n,
    shot: 'profile',
    search: () => '1 inch 10 series T-slot aluminium extrusion',
    text: '1" × 1" 10-series T-slot aluminium extrusion, cut to length. The rails fit between the legs, flush with their outsides; the leg ends take the levelling mounts.',
  },
  {
    match: /^Silver Corner Bracket/,
    title: () => 'Silver Corner Bracket',
    text: 'L bracket, 1" long, for 1" rail, anodised aluminium. Comes with two 1/4"-20 × 1/2" button head screws and two end-feed nuts. One per rail end, centred: under the top rails, on top of the bottom rails.',
    code: 'McMaster 47065T236',
    shot: 'lBracket',
    search: () => '1 inch 10 series T-slot corner bracket',
  },
  {
    match: /^Levelling mount/,
    title: () => 'Levelling mount',
    text: 'Antislip levelling mount for 1" rail: Ø1" base, 1/4"-20 stud into the tapped leg end, adjusting nut and lock nut. Turn to level the table.',
    code: 'McMaster 47065T341',
    shot: 'foot',
    search: () => 'Antislip Leveling Mount for 1" High Single Rail',
  },
  {
    match: /^Drop-in T-nut 1\/4"-20/,
    title: () => 'Drop-in T-nut 1/4"-20',
    text: 'Roll-in nut with a spring ball: drop it into the inner slot of a top rail after the frame is built and turn it a quarter turn; the ball holds it in place. Takes a 1/4"-20 × 3/8" button head screw through the pan’s folded edge.',
    code: 'McMaster 6000N501',
    shot: 'tNut',
    search: () => '1/4-20 drop in T-nut 10 series',
  },
  {
    match: /^Stainless steel pan/,
    title: (n) => n,
    text: '1/16" stainless steel sheet with its edges folded down 0.875", bent to order by a sheet metal shop. It drops into the opening between the top rails, flush with them, and is screwed to the rails through its folded edges.',
  },
  {
    match: /^(Leg|Long rail|Short rail|Centre rail|End stretcher|Back stretcher)/,
    title: (n) => n,
    shot: 'profile',
    search: (n) => `${series(n)} T-slot aluminium extrusion profile`,
    text: 'T-slot aluminium profile, cut to length. Fittings bolt into its slots with drop-in T-nuts; the leg ends are tapped for the levelling feet.',
  },
  {
    match: /^4 Hole Inside Corner Gusset/,
    title: () => '4 Hole Inside Corner Gusset',
    text: '2" × 2" × 7/8" triangle, 3/16" walls, open window in the sides. Two Ø0.281" holes 1" apart in each leg, reached through Ø0.5" access holes in the diagonal face. Joins each long top rail to its leg, and lies flat in each back low corner joining the end and back stretchers.',
    code: 'CB-010-K',
    shot: 'largeGusset',
    search: () => '10 Series 4 Hole Inside Corner Gusset',
  },
  {
    match: /^2 Hole Inside Corner Gusset/,
    title: () => '2 Hole Inside Corner Gusset',
    text: '1" × 1" × 7/8" triangle, 3/16" walls, triangular window through the sides. One Ø0.281" hole in each leg, 0.5" from the corner. Joins each short top rail to its leg.',
    code: 'CB-010-A',
    shot: 'smallGusset',
    search: () => '10 Series 2 Hole Inside Corner Gusset',
  },
  {
    match: /^2 Hole Inside Corner Bracket/,
    title: () => '2 Hole Inside Corner Bracket',
    text: 'Plain L bracket, 1" × 1" legs (25.2 mm), 7/8" wide (22.6 mm), 3/16" thick, rounded free ends, one Ø0.27" hole in each leg. Sits under each low stretcher end, against the leg.',
    code: 'CBS-010-A',
    shot: 'lBracket',
    search: () => '10 Series 2 Hole Slotted Inside Corner Bracket',
  },
  {
    match: /^Hidden Corner Connector/,
    title: () => 'Hidden Corner Connector (inside to inside)',
    text: 'Small L (about 25 × 26 mm arms, 9 mm wide) that sits in the inside corner of a joint, one arm in the facing slot of each profile, locked with an M5 grub screw per arm. Barely visible once fitted.',
    code: 'HC-010-A',
    shot: 'hiddenConnector',
    search: () => '10 Series Hidden Corner Connector',
  },
  {
    match: /^Joining plate/,
    title: () => '2 Hole Joining Plate',
    text: '1" × 2" × 3/16" plate, Ø0.281" holes 1" between centres. Bolted under a top rail; the free hole takes a button head bolt up into the top.',
    code: 'JP-010-A',
    shot: 'tab',
    search: () => '10 Series 2 Hole Joining Plate',
  },
  {
    match: /^3 Hole Joining Plate/,
    title: () => '3 Hole Joining Plate',
    shot: 'joiningPlate3',
    search: () => '10 Series 3 Hole Joining Plate',
    text: '3" × 7/8" × 3/16" straight plate, three holes 1" apart. Across the centre rail to carry both top panels: middle hole bolted into a drop-in T-nut in the rail, two button head bolts up into the panels through the outer holes.',
  },
  {
    match: /^Levelling foot/,
    title: (n) => n,
    text: 'Antislip levelling mount for 1" rail: Ø1" base, 1/4"-20 stud into the tapped leg end, adjusting nut and lock nut. Turn to level the desk.',
    code: 'McMaster 47065T341',
    shot: 'foot',
    search: () => 'Antislip Leveling Mount for 1" High Single Rail',
  },
  { match: /^Plywood top/, title: (n) => n, text: '3/4" plywood, dropped in between the top rails flush with them and screwed up through the joining plates.' },
  { match: /^Linoleum/, title: () => 'Linoleum', text: 'Furniture linoleum glued to the plywood top.' },
  { match: /^Post/, title: (n) => n, shot: 'rod', search: (n) => `chrome optical shaft ${n.match(/Ø\d+/)?.[0] ?? ''} mm`, text: 'Chrome optical shaft standing in a flange coupling; the shelves are clamped to it.' },
  { match: /^(Rail|Crossbar)/, title: (n) => n, shot: 'rod', search: (n) => `chrome optical shaft ${n.match(/Ø\d+/)?.[0] ?? ''} mm`, text: 'Chrome rod held by cross clamps: rails run front and back over the sheet, crossbars under it.' },
  { match: /^Cross clamp/, title: (n) => n, shot: 'clamp', search: (n) => `cross optical axis fixing clamp ${n.match(/Ø\d+/)?.[0] ?? ''} mm`, text: '90° cross clamp that grips a post and a rail or crossbar.' },
  { match: /^Flange coupling/, title: (n) => n, shot: 'flange', search: (n) => `flange coupling ${n.match(/Ø\d+/)?.[0] ?? ''} mm`, text: 'Flange that the post stands in; the bottom sheet rests on it.' },
  { match: /^Shaft collar/, title: (n) => n, shot: 'collar', search: (n) => `shaft collar ${n.match(/Ø\d+/)?.[0] ?? ''} mm`, text: 'Collar that locks the bottom sheet on the posts.' },
  { match: /sheet$/, title: (n) => n, shot: 'sheet', text: 'Shelf sheet, drilled for the posts. Sizes and hole positions are in the parts list.' },
];

export function partInfo(name) {
  const p = PARTS.find((x) => x.match.test(name));
  if (!p) return { title: name, text: '' };
  return { title: p.title(name), text: p.text, code: p.code, shot: p.shot, link: p.search ? amazon(p.search(name)) : null };
}

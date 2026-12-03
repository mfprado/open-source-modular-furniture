# Open Source Modular Furniture

An open source furniture project. Standard off-the-shelf parts, sized to
your space, with everything you need to buy and build them.

Live: https://mfprado.github.io/open-source-modular-furniture/

Calculator for minimalist rod and acrylic shelf units in the style of the HushLume
3 tier keyboard stand. Enter width, depth, total height and number of shelves; get a
parts list, hole positions for the acrylic, assembly steps with clamp heights, and a 3D
preview.
![Rod shelf configurator: settings on the left, 3D view in the middle, Your build panel on the right](docs/screenshot-rod-shelf.png)
![Profile desk in the same layout](docs/screenshot-profile-desk.png)
![Drawing view: the desk as a technical drawing with dimension lines](docs/screenshot-drawing-view.png)

The profile desk is based on the open source Profile Desk Frame by Palmer Purcell (CPlot,
[@c.plot_ on Instagram](https://www.instagram.com/c.plot_/)). The coffee table is designed by
CPlot too.

## Contributing

You don't need to code. Designers are welcome: the AI agent does the programming, you make
the design decisions.

**New here? Start with the contributor guide slides**
([Google Slides](https://docs.google.com/presentation/d/1I9-3j3nR0PeYaLsFDj4lVqFOk5Pe61Ug/edit) ·
[PDF](docs/contributing-guide.pdf)): a walkthrough of contributing with the Claude desktop
app, from opening the project to the pull request.

https://github.com/user-attachments/assets/7c24820d-a20d-40ba-b46a-5c2258b0ef55

1. In the Claude desktop app, open **Code**, pick **This computer** as the environment
   and **Choose…** a folder such as Documents. (Other AI coding agents work too: Claude
   Code, Codex, Cursor…)
2. Say:

   ```text
   I want to work on this repository https://github.com/mfprado/open-source-modular-furniture. Clone it and let's start working there.
   ```

   Next time, choose the `open-source-modular-furniture` folder and just say
   `let's work on this`.
3. It follows `.agents/skills/contribute/SKILL.md`: it sets up the agent's design skills
   and browser (`node scripts/setup.mjs`), gets the site running on your computer, asks
   what you want to do, and builds it with you in small steps, showing a
   screenshot after each one. For a new piece it first writes a design brief with you
   (`docs/designs/<piece>.md`): parts and where their sizes come from, the settings people
   can change, the rules, the warnings and the assembly steps. Then it builds the parts
   list, the page, the 3D model and the PDF, one at a time.
4. It checks the work (tests plus screenshots of each scenario) and opens a pull request
   in the standard shape, `.github/pull_request_template.md`: what it adds, the issue,
   the design brief, parts and sources, test output, screenshots, assumptions to verify
   and next steps.

How the site should look, and why, is in [DESIGN.md](DESIGN.md).

## Site layout

The home page (`#home`) is the first page on a first visit: what the project is, how it
works, a card per piece and the latest ideas. The site name in the top bar links back to it.

The top bar groups the pieces by furniture type (Shelving, Desks & tables, …), one menu per
type, with the Ideas board at the end. Each piece has its own URL hash, so
`…/open-source-modular-furniture/#desk` opens the profile desk directly.

To add a piece, add it to its group in `src/catalog.js` (or start a new group) and give it
an entry in `TABS` in `src/main.js` with the same id. Give it a `render` too: a still of its
3D view at the default settings in `assets/renders/`, shown on its home page card.

## Ideas

The Ideas page is a board of pieces that are not in the configurator yet. Suggest one by
[opening an idea issue](https://github.com/mfprado/open-source-modular-furniture/issues/new?template=idea.md).

Each idea keeps its issue **open**: it's where anyone who wants to help build it leaves
notes, links and pictures. The card on the board links to the issue and lists its
collaborators (everyone who opened or commented on it), loaded live from GitHub.

Ideas go on the board as proposed. Working out parts and assembly comes later, when
someone designs the piece.

### Adding an idea to the board (contributors)

Ideas are plain data in `src/ideas.js`. The `add-idea` skill in
`.agents/skills/add-idea/SKILL.md` turns an issue into a card and follows the rules for
what goes on one. To run it with an AI coding agent (Claude Code, Codex or another):

1. Clone the repo and start the agent in it. Claude Code loads the skills automatically
   (`/add-idea`); other agents find them through `AGENTS.md`.
2. Ask with the issue number:

   ```text
   add the idea from issue #12 to the board
   ```

   In Claude Code you can also type `/add-idea 12`.
3. The agent reads the issue, adds the entry to `src/ideas.js`, draws a sketch if the
   issue has a picture of the goal (for example "a square lamp like this" plus a photo) or
   a description clear enough to draw,
   runs `node --test`, takes a screenshot of the board and opens a PR that references the
   issue (`Refs #12`, never `Closes`, so the issue stays open).
4. Review the card wording against the issue, and the sketch against the picture or text, then
   merge.

Without an agent, follow the same rules by hand: copy an entry in `src/ideas.js`,
keep the proposer's words, add `issue`, and reference the issue in the PR without
closing it.

## Construction

- Chrome optical shaft posts stand in flange couplings (feet).
- Bottom sheet rests on the flanges, posts pass through holes, shaft collars lock it.
- Each upper shelf: a 90° cross clamp per post under the sheet holds a depth crossbar;
  a cross clamp per post over the sheet holds a width rail front and back.
- If the acrylic would sag more than span / 250, middle columns are added.

### Coffee table

Design brief: [docs/designs/coffee-table.md](docs/designs/coffee-table.md).

- Four 1" 10-series T-slot legs on levelling mounts, with a ring of rails flush with the leg
  tops and another flush with the leg ends, all fitted between the legs.
- One corner bracket (McMaster 47065T236) per rail end, centred: under the top rails, on
  top of the bottom rails. None on the inner faces of the top rails, where the pan folds down.
- The top is a 1/16" stainless steel pan, bent to order with its edges folded down 0.875".
  It drops into the opening between the top rails and is screwed to their inner slots
  through the folds, one 1/4"-20 screw and drop-in T-nut per 300 mm of each side.
- Optional middle rail under the pan, parallel to the longer sides and flush with the top
  rails, with a bracket each side at both ends; the two folds it meets get a 3" notch, and the pan
  rests on it, 1/16" above the top rails.
- Warns when the table is taller than 1.5 × its narrower side.

### Clamp lamp

Design brief: [docs/designs/clamp-lamp.md](docs/designs/clamp-lamp.md). Idea: #2.

- Four Ø6 rod legs on feet, with a square frame of four rails near the bottom and another at
  the top. Every rail end is clamped to a leg with a 90° cross clamp: 8 per frame.
- At each corner the width rail sits one clamp above the depth rail. Rails sit outside the
  legs.
- The shade is one sheet of paper or paper board wrapped round the four legs, outside them and
  touching, pulled tight and glued at one seam (a 10 mm overlap). Its edges stop 15 mm
  clear of the horizontal rods, top and bottom, so it touches none of them.
- One diagonal rod joins two opposite legs inside the bottom frame, a clamp on each, above the bottom rails (18
  clamps in all). Two SK6 shaft supports (sourcing map, 6 mm bore) slide onto it upside down, 50
  mm apart, and the rechargeable light is glued on top of their flat bases, shining up into the
  shade.
- The paper height and the leg height are separate settings; the whole lamp height follows: leg height plus paper height plus 60 mm (2 × the paper's 15 mm clear gap from the rods and the clamp's height). A Light on / off switch above the 3D view fades the light on and off, with the paper glowing warm (the PDF always shows it off). The paper starts below the underside of the light, so the light stays hidden from the side. The rail overhang past the clamps and the legs' stick-out above the top frame are settings too; the paper's clear gap from the rods is fixed at 15 mm.
- Warns when the shade is shorter than the 100 mm light.

## Run

No build step. Serve the folder and open it:

```sh
node scripts/serve.mjs        # or: python3 -m http.server 8000
# http://localhost:8000
```

In the Claude desktop app (Code, environment **This computer**, this folder), Claude starts it for
you from `.claude/launch.json`.

Tests: `node --test`

## Assumptions to verify

- Flange (`FLANGES`) and cross clamp (`CLAMPS`) sizes come from Temu listing images
  (2026-10-24). Clamp length and some flange plate diameters were not shown; measure
  real parts and update.
- Clamps on that listing only go to 10 mm bore, so rods are limited to Ø6, 8, 10.
- Sag check treats fluted acrylic as solid sheet of the same thickness; fluted is stiffer
  along the flutes, weaker across.
- Coffee table: the height the levelling mount adds (taken as 1", like the desk), the
  largest pan the sheet metal shop can bend, and the drop-in T-nut listing (McMaster
  6000N501, page not read). There is no pan flex warning yet; see the design brief.

- Clamp lamp: the cross clamp (Generic 6x6, Amazon UK B0HFZRMNVT) has no body size on its
  listing, so the model borrows the Rod shelf's estimate for a Ø6 clamp. The feet are not
  chosen (drawn as the Rod shelf's Ø6 flange coupling). The 10 mm rail overhang and 20 mm
  leg stick-out come from the designer's photo. The SK6 supports' listing gives only the 6 mm bore, the Ø5.5 mounting hole and the 20 mm hole centre height; the base size in the model (32 × 21 × 6 mm) is an estimate, and so is the 50 mm gap between the two. The light is drawn as a Ø100 mm round disc (the listing's 10 cm width read as the diameter; to measure). Its battery and run time are not on its listing. The 10 mm glued overlap of the paper is a guess. The ranges and the 100 mm default leg height were proposed, not measured.

## Support

This project is free and open source. If it helped you build something, [buy the maintainers a coffee](https://cafecito.app/mfprado).

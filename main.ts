// One Packet, One Genius Upgrade
// make.fun bounty u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8
// Writes one vivid sentence (at most 180 characters) to /output/entry.txt,
// naming the single best real-world upgrade that turns a packet of instant
// noodles into a restaurant-grade bowl.
//
// Candidate drafts (judged on: on-subject, kitchen-plausible, vivid,
// one sentence, fresh past the obvious egg / cheese / chili oil):
// 1. "Swirl a spoonful of black garlic oil through the broth — inky, smoky,
//    faintly bitter — and the flat packet soup turns into a ramen-shop bowl
//    that tastes like it simmered all day."
//    -> CHOSEN. Black garlic oil (mayu) is a real ramen-shop technique, not
//    the banned obvious trio; "inky, smoky, faintly bitter" delivers aroma,
//    colour and taste; "simmered all day" is the restaurant payoff.
// 2. "Finish with black garlic oil, its inky smoke and faint bitterness
//    turning flat packet broth into a bowl that tastes like it simmered
//    all day."
//    -> Same upgrade, flatter rhythm; "its inky smoke" is vaguer than the
//    chosen line's three-beat tasting note.
// 3. "Drop a knob of miso butter into the steaming broth and watch it melt
//    into a nutty, salty gloss that coats every strand like a ramen shop's
//    tare."
//    -> Vivid and real, but miso butter reads as a richness trick; the black
//    garlic oil's smoky bitterness is the fresher, more surprising note.
// 4. "Brown a spoonful of butter with soy sauce until nutty, then whisk it
//    through the noodles for a glossy, ramen-shop finish."
//    -> Kitchen-plausible, but brown butter + soy is a known pantry move and
//    the sentence tells rather than shows the bowl.
// 5. "Char scallions in smoking oil until the edges blacken, then pour the
//    smoky green oil over the noodles for a bowl that smells like a grill."
//    -> Fresh and vivid, but two steps (char, then pour) blur the "single
//    upgrade" into a small recipe.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Swirl a spoonful of black garlic oil through the broth — inky, smoky, faintly bitter — and the flat packet soup turns into a ramen-shop bowl that tastes like it simmered all day.";

// Self-check the gate before writing: the entry must be 1-180 characters.
if (LINE.length < 1 || LINE.length > 180) {
  throw new Error(`entry line must be 1-180 characters, got ${LINE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `Midnight Honey-Chili Cheddar Lace Toast
1 thick slice sourdough + 4 pantry staples: 1 tsp butter, 3 tbsp grated cheddar, 1 tsp honey, a pinch of chili flakes.
1) Toast sourdough until deep golden and crisp. 2) Spread butter edge to edge while hot. 3) Scatter cheddar thinly, letting strands spill past crust; broil 60-90 seconds until bubbling and browned into a crunchy lace. 4) Drizzle honey in a zigzag, dust with chili flakes, and eat at once: shattering, salty-sweet, tangy, with a gentle midnight kick. Ready in 5 minutes, no special tools.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");

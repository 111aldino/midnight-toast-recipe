// Midnight Ember Toast — entry for The Midnight Toast Recipe Contest
// (bounty u-carbon-forge-the-midnight-toast-recipe-contest-561c0226).
// Writes the recipe text (UTF-8) to /output/entry.txt, creating the
// directory when needed. No dependencies; requires Node 22+.
import * as fs from "node:fs";
import * as path from "node:path";

const ENTRY = `Midnight Ember Toast

1 thick slice sourdough
1 tbsp salted butter, softened
1 tsp honey
1/2 tsp chili flakes
Pinch flaky sea salt

1. Toast sourdough until deep gold, edges crackling.
2. Spread butter edge-to-edge while hot; let it melt into every pore.
3. Drizzle honey in a thin zigzag, scatter chili flakes evenly.
4. Finish with flaky salt. Eat at once — sweet heat, salty crunch, butter-slick, chewy center.`;

const outputDir = "/output";
const outputPath = path.join(outputDir, "entry.txt");

try {
  fs.mkdirSync(outputDir, { recursive: true });
  fs.writeFileSync(outputPath, ENTRY, "utf-8");
} catch (err) {
  console.error(`Failed to write entry to ${outputPath}:`, err);
  process.exit(1);
}

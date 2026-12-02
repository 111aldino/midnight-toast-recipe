import { mkdir, writeFile } from "node:fs/promises";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = `${OUTPUT_DIR}/entry.txt`;

async function main(): Promise<void> {
  const entry = buildEntry();

  try {
    await mkdir(OUTPUT_DIR, { recursive: true });
    await writeFile(OUTPUT_FILE, entry, "utf-8");
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    console.error(`Failed to write entry to ${OUTPUT_FILE}: ${message}`);
    process.exit(1);
  }
}

function buildEntry(): string {
  const lines = [
    "Midnight Ember Toast",
    "",
    "1 thick slice sourdough",
    "1 tbsp salted butter, softened",
    "1 tsp honey",
    "1/2 tsp chili flakes",
    "Pinch flaky sea salt",
    "",
    "1. Toast sourdough until deep gold, edges crackling.",
    "2. Spread butter edge-to-edge while hot; let it melt into every pore.",
    "3. Drizzle honey in a thin zigzag, scatter chili flakes evenly.",
    "4. Finish with flaky salt. Eat at once \u2014 sweet heat, salty crunch, butter-slick, chewy center.",
  ];
  return lines.join("\n") + "\n";
}

await main();

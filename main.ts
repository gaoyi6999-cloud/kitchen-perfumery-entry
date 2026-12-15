import { mkdirSync, writeFileSync } from "node:fs";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });

const parts = [
  "Sweet Iris, Kitchen Batch No. 1 — an original inspired-by blend, not the proprietary formula. Makes 20.00 g.",
  "Use cosmetic-grade accords/oils and follow each supplier's IFRA limit.",
  "Top: blackcurrant accord 0.30 g; pear accord 0.40 g.",
  "Heart: iris accord 0.55 g; jasmine accord 0.45 g; orange blossom accord 0.35 g.",
  "Base: praline accord 0.65 g; vanilla accord 0.55 g; patchouli oil 0.25 g; tonka accord 0.50 g.",
  "Carrier: perfumer's alcohol 16.00 g. Total: 20.00 g (4.00 g scent blend + 16.00 g carrier).",
  "Method: 1) Tare a clean glass bottle on a 0.01 g scale and weigh the base, then heart, then top accords straight into it. 2) Add the alcohol, cap, and shake 30 seconds. 3) Macerate 14 days in a cool, dark cupboard, shaking gently once a day for the first week. 4) Rest 48 hours, filter through a coffee filter into a spray bottle, and label it with the date and ingredients.",
  "Patch test: dab one drop inside the elbow, wait 24 hours, and do not use it if the skin itches, burns or reddens; keep it away from eyes and broken skin.",
];
const line = parts.join("\n");

writeFileSync(`${outputDir}/entry.txt`, line);
console.log(line);

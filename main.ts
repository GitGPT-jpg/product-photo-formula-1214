import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PART_ONE = `FORMULA: "[PRODUCT: name+material+color], centered on [SURFACE] against seamless [BACKGROUND], [ANGLE: 45-degree three-quarter], shot on [LENS: 85mm, f/8], [LIGHTING: large softbox left at 45 degrees, white reflector right, one soft shadow], [STYLE: clean e-commerce, true color, sharp label], no props, no hands, no text, square crop, product fills 80% of frame."`;

const PART_TWO = `EXAMPLE: "Matte black ceramic mug, centered on pale oak against seamless warm-white, 45-degree three-quarter, 85mm f/8, softbox left at 45 degrees plus reflector right, clean e-commerce, true color, sharp glaze, no props, hands or text, square, mug fills 80%." Swap only bracketed words; keep angle, lens and light fixed for a matching store grid.`;

function validate(text: string): string {
  const chars = [...text].length;
  const words = text.trim().split(/\s+/).length;
  if (chars < 1 || chars > 780) throw new Error(`entry must be 1-780 chars, got ${chars}`);
  if (words >= 120) throw new Error(`entry must be under 120 words, got ${words}`);
  for (const slot of ["PRODUCT", "BACKGROUND", "ANGLE", "LENS", "LIGHTING", "STYLE", "EXAMPLE"]) {
    if (!text.includes(slot)) throw new Error(`missing slot ${slot}`);
  }
  return text;
}

const entry = validate(`${PART_ONE}\n${PART_TWO}`);
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry);

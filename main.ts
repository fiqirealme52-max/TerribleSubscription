// One product review of the human experience, filed by a reluctant subscriber.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const review =
  "Being human: gorgeous planet, terrible subscription — 8-hour nightly charging, knees expire at 40, no cancel button ★★☆☆☆";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), review + "\n", "utf8");

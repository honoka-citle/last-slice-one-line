// Last Slice, One Line — limit: 140 characters.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The final slice speaks for itself.
const plea = "Take me. I'm not leftover — I'm the limited edition they were all too polite to claim.";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), plea, "utf8");

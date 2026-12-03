import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

// One Emoji for Your Wallet Today — 3 Dec 2026.
// BTC crashed ~-13% intraday ($59,650 -> ~$50,700, lowest since Aug 2024).
// The wallet today is a headstone: the portfolio is buried,
// and all that is left after the crash is its grave.
const emoji = "🪦";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR
  ? resolve(process.env.MAKEFUN_OUTPUT_DIR)
  : "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), emoji + "\n", "utf8");

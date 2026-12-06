// Gold or Bitcoin: One Line, One Year Out
// Pick grounded on LIVE year-scale numbers at build time (6 Dec 2026 ~12:47 WIB):
//   BTC $43,869, down 51.1% over 1 year (CoinGecko)
//   Gold (XAUT) $3,748.94, down 10.6% over 1 year (CoinGecko)
//   Central banks bought 675 tonnes of gold in Jan–Sep 2026, Q3 +42% YoY (World Gold Council)
// Year-horizon evidence, not one day's move: over 12 months gold kept ~90% of its value
// while Bitcoin halved, and the structural buyer kept buying through the dip.
// One line, no network access at run time: prices are build-time constants.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const ENTRY =
  "Gold: down 10% in a year while Bitcoin fell 51% — central banks still bought 675 tonnes of it; the boring rock outlasts the rollercoaster.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");

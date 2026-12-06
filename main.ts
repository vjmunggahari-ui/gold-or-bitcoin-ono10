// Gold or Bitcoin: One Line, One Year Out
// Pick grounded on live prices at build time (6 Dec 2026 ~06:30 WIB):
//   BTC $42,966, down 5.4% in 24h (CoinGecko)
//   Gold $3,795/oz, up ~1.7% on 5 Dec (goldprice.com / Finnhub XAU/USD)
// One line, no network access at run time: prices are build-time constants.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const ENTRY =
  "Gold: at $3,795 it rose 1.7% the day Bitcoin fell 5.4% — a store of value holds when risk sells off, even if its upside is capped.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");

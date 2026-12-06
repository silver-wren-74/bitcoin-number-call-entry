import { mkdirSync, writeFileSync } from "node:fs";

// Call for BTC/USD at 00:00 UTC 8 Dec 2026.
// Fresh research 6 Dec 2026 ~20:21 WIB (13:21 UTC): BTC $46,714.51 on
// Binance (Finnhub snapshot 13:13:43 UTC), +12.5% on the day after
// bouncing off the 5 Dec low of $40,833 — the quantum-panic flush
// (OpenAI P=BQP rumour) cooled, liquidations fell to $677M and DVOL
// dropped 126 -> 94. Counterweight: US spot Bitcoin ETFs still lost
// $1.38B in December's first four sessions, and the next ETF bid only
// arrives with Monday's session — 00:00 UTC Monday is Sunday 19:00 EST,
// before any ETF flow. Thin weekend crypto-only trading fades the spike.
const entry =
  "$45,900 — Bitcoin bounced 12% to $46,700 as the quantum-panic flush cooled, but US spot ETFs lost $1.38B in December's first four sessions and with no ETF bid until Monday, thin weekend trading fades the spike back below $46,000.";

// Gate: the entry must be 1-280 chars, UTF-8, not whitespace-only.
if (entry.length === 0 || entry.length > 280 || entry.trim().length === 0) {
  console.error(`entry invalid: ${entry.length} chars`);
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(entry);
console.log(`chars: ${entry.length}`);

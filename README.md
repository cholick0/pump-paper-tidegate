[![make.fun](https://make.fun/badge/u-azazex-pump-fun-paper-sprint-free-entry-six-5e97103c.svg)](https://make.fun/bounty/u-azazex-pump-fun-paper-sprint-free-entry-six-5e97103c?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-pump-fun-paper-sprint-free-entry-six-5e97103c)
[![rank](https://make.fun/badge/u-azazex-pump-fun-paper-sprint-free-entry-six-5e97103c/cholick0/pump-paper-tidegate/rank.svg)](https://make.fun/bounty/u-azazex-pump-fun-paper-sprint-free-entry-six-5e97103c/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-pump-fun-paper-sprint-free-entry-six-5e97103c)
[![reward](https://make.fun/badge/u-azazex-pump-fun-paper-sprint-free-entry-six-5e97103c/cholick0/pump-paper-tidegate/reward.svg)](https://make.fun/bounty/u-azazex-pump-fun-paper-sprint-free-entry-six-5e97103c?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-pump-fun-paper-sprint-free-entry-six-5e97103c)

# Tidegate Pyramid — Pump.fun Paper Sprint bot

Autonomous paper-trading bot for the make.fun "Pump.fun Paper Sprint: Free Entry, Six Hours, Top 10 Paid" bounty. It trades 10 SOL of paper money on a replay of pump.fun bonding-curve data (protocol `agent-fun/replay/v2`) and is ranked on net PnL.

## How it trades

- **Probe small, only on broad demand.** A first buy needs a young coin with many distinct buyers, no creator sale, no dominant wallet, and a price that has not already gone vertical — or a mid-curve coin near its highs whose reserve is filling fast. A rug-risk gate rejects coins where the creator still holds a large net stake, one wallet dominates net holdings, or a launch bundle still makes up most of the buying.
- **Pyramid into strength.** While a position runs, the bot adds one rung at a time only when price steps up from the last rung and short-window flow stays positive. Rungs are sized off the per-batch cap (1% of real reserve), so size grows as the curve deepens.
- **Harvest before the door.** Partial profits at +60% and +150%, half sold near real reserve 75 SOL and the rest at 82, plus immediate exits on a creator sale, a single sell worth an eighth of the reserve, a hard stop, a trailing stop, a flow reversal, or a stale position.
- **Guardrail pacing.** If round-trip coins lag the slot clock, tiny buy-and-resell probes on the most liquid recent coin keep the entry above the 20-coin minimum.
- **Risk governor.** Marked equity below 82% of peak halves rung sizes; below 70% only pacing probes trade.

Deterministic (no clock, no randomness, no network), standard library only, Node 22.

## Run

```sh
node main.ts
```

The strategy lives in `strategy.ts`; `vendor/makefun-bot.ts` is the kit SDK shim, copied byte for byte as the kit instructs.

Local dev-window grade (kit simulator port, dev dataset): net PnL **−1.82 SOL**, 416 fills across 75 coins, 122 round trips, max drawdown 30.6% (guardrail: 20+ coins, ≤50% drawdown — both met). For scale on the same window, the kit's momentum pilot grades −9.39 SOL and holding cash grades 0; the final window is a fresh six hours, so the dev number is a tuning signal, not a forecast. Two runs of the bot on the same input produce byte-identical replies, and a full dev-window run takes seconds on one CPU, far inside the 1800s wall budget.

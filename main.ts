// Tidegate Pyramid — entry point for the Pump.fun Paper Sprint bounty.
//
// The grader runs `node /bot/main.ts` (Node 22, types stripped, nothing installed).
// All decisions live in strategy.ts; the wire protocol is the kit SDK shim in
// vendor/makefun-bot.ts, copied byte for byte as the kit instructs.

import { runBot } from './vendor/makefun-bot.ts';
import { createStrategy } from './strategy.ts';

await runBot(createStrategy());

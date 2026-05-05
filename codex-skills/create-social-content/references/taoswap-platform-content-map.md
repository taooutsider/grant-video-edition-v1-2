# TaoSwap Platform Content Map

Use this reference when the user asks for TaoSwap content sourced from the product itself. This file is a platform-analysis map, not a frozen data source. Re-fetch API data and inspect the live site before publishing current numbers.

Observed platform surfaces:

- Home swap: "One swap. 128 subnets. Endless opportunities.", subnet ticker, swap card, validator settings, wallet connect.
- Product traction surface: estimated usage, swap volume in TAO/USD, total swaps, 0% protocol fees, no-platform-fee positioning, TradingView chart credit, zero-revenue footer.
- Advanced Market: focused swap surface for TAO/subnet trades.
- Smart Actions: Allocate and Migrate workflow. Allocate includes Top 10 Market Cap, All in Root, All in Subnets, Custom. Migrate includes Change Validator and Exit to TAO. DCA is marked soon.
- Explore Subnets: live table with price, 1h/24h/7d/30d/90d, market cap, emission, EMA, burn, chain buys, miners, HHI, Nakamoto, TAO in pool, alpha in pool.
- Subnet detail pages: identity links, TradingView chart, local swap widget, price/market/pool cards, stake distribution, Metagraph, Distribution, Transactions, Holders, Hyperparameters, History.
- Explore Validators: dominance, delegators, fees/take, root weight, root stake, alpha stake, total stake, stake proportion.
- Accounts and portfolio routes: useful for wealth distribution, public account exploration, and wallet-specific content only when the user supplies an address.
- Blocks/status/price/API docs: useful for chain-activity, reliability, and journal posts.

Default content mining loop:

1. Pick a product surface: Home, Smart Actions, Subnets, Subnet Detail, Validators, Accounts, Blocks, Price.
2. Pull the smallest relevant endpoint from `references/taoswap-api.md`.
3. Compare at least two metrics before writing: price plus liquidity, chain buys plus burn, market cap plus holders, validator dominance plus delegators, APY plus take and stake composition.
4. Decide the content format: journal, table screenshot, quote-post, product walkthrough, educational breakdown, or weekly watchlist.
5. Write in TaoSwap's live X style: concrete first line, compact proof, no abstract slogans, no generic "signal/noise" language.

High-value recurring series:

- Daily TAO UTC close journal: price, 1D/7D/30D/1Y, volume, range, tomorrow's level to watch. Use closed UTC rows only.
- Weekly TAO UTC close journal: Monday-Sunday completed week only. Never use current-week partial data.
- Subnet market table: top market cap, top 24h/7d movers, chain buys, liquidity, burn, miners, HHI, Nakamoto.
- "One subnet, five checks": price, market cap, TAO pool, holders/miners, stake distribution.
- Validator concentration: top 5/top 10 dominance, delegator count, take, root/alpha stake split.
- Smart Actions education: show what a user can do with Allocate or Migrate without promising outcomes.
- Wealth distribution: account thresholds and staked-alpha thresholds, framed as ecosystem structure, not wallet shaming.
- Chain pulse: latest blocks, event/extrinsic counts, and what the explorer lets users inspect.
- Product proof: swap volume, total swaps, 0% protocol fees, 128 subnets, language support, release cadence when verified.

Content angles that fit TaoSwap:

- "Top subnet by market cap still needs a second read. Check liquidity, holders, emissions, burn, and concentration together."
- "Validator dominance is a market-structure metric. Delegator count, take, root stake, alpha stake, and APY belong in the same view."
- "A green 7D move with thin pools reads differently from a green 7D move with deep TAO liquidity and broad holders."
- "Smart Actions is a product story about reducing manual steps in Bittensor portfolio management. Keep it workflow-specific."
- "Subnet detail pages are a data-dense visual: chart on one side, swap context, stake distribution, and metagraph underneath."

Freshness guard:

- Treat homepage price, subnet rows, validators, block count, usage stats, APY, and registration cost as snapshots.
- Always include retrieval UTC when a number appears in copy.
- Use current TaoSwap API schema before relying on endpoint names.
- If the site and API disagree, pause and identify the source before publishing.
- Never present APY, price moves, validator selection, or subnet allocation as a recommendation.

Example snapshot observed on 2026-05-05T12:32:09Z:

- 128 subnets excluding root, about 4.97M TAO aggregate subnet market cap, about 2.02M TAO in root pools, 3,972 active miners, 35 subnets with nonzero chain buys.
- Last full TAO UTC close available then: 2026-05-04 at $285.08, with the 2026-05-05 row excluded as partial.
- Top validator dominance then: top 5 about 54.51%, top 10 about 74.25%.
- Wealth distribution then: 101,910 accounts, 36,837 accounts at or above 1 TAO total, 970 accounts at or above 1,000 TAO total.
- Registration cost then: about 1,630.43 TAO.

Do not reuse those numbers as current facts without re-fetching.

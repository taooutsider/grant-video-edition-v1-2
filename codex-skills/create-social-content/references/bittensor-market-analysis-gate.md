# Bittensor Market Analysis Gate

Use this file before creating TAO, dTAO, subnet, validator, APY, technical-analysis, market journal, or trading-context content for TaoSwap.

This file is not a replacement for the other Bittensor trading skills. It is the content-engine checklist that tells the TaoSwap writer when to use those skills.

This gate was added after reviewing the local Tiger Research and Bittensor trading workspaces:

- `<local-market-research-repo>`
- `<local-bittensor-api-workspace>`
- `<local-bittensor-context-library>`
- local skills: `bittensor-alpha-hunter`, `bittensor-subnet-day-trading`, `bittensor-subnet-swing-trading`, `bittensor-subnet-scalping`, `taostats-market-intel`, `execution-cost-simulator`, and `subnet-invalidation-engine`

Use those sources as methodology. Do not publish old cached values from Tiger files as current data unless the user explicitly asks for historical context.

## Orchestration Rule

The TaoSwap content engine should ask the specialist skills for the analysis shape, then write the post.

Default routing:

- Human X copy: `human-crypto-x-writing` as the final gate.
- TAO close or chart: TaoSwap helper plus this gate.
- Subnet opportunity: `bittensor-alpha-hunter` plus `taostats-market-intel`.
- dTAO flow or liquidity: `taostats-market-intel`.
- APY or validator content: `bittensor-validator-apy-selector`.
- Trade horizon: `bittensor-trade-horizon-router`, then scalp/day/swing skill as selected.
- Invalidation or next marker: `subnet-invalidation-engine`.
- Slippage or order-size claims: `execution-cost-simulator`.
- Rotation or allocation: `bittensor-subnet-rotation` plus `risk-bounded-capital-allocator`.

Output should never sound like a raw trading report. The analysis can be deep; the post should be sharp, concrete, and publishable.

## Core Standard

Market content must start as analysis, then become copy.

Before writing the post, produce an internal market read with:

1. `source freshness`
2. `time window`
3. `price behavior`
4. `volume or flow confirmation`
5. `liquidity or execution context`, when available
6. `technical state`
7. `risk or invalidation`
8. `next marker`

If the data cannot support those fields, write a lighter snapshot and say what is missing.

## Source Priority

For current Bittensor market content:

1. TaoSwap API for TAO price history, TaoSwap product data, subnet snapshots, validator profiles, portfolio history, blocks, events, and free read-only fallback data.
2. TaoStats API for dTAO flow, validator APY, stake balances, slippage, liquidity, pool data, and subnet market metrics when available.
3. TAO.APP API when an official endpoint exists for the required data.
4. Bittensor RPC or `btcli` only for final chain truth, preflight, or execution-related checks.
5. HTML scraping only as a marked fallback.

Every live market post needs source, endpoint, retrieved UTC time, and whether the latest row was partial or closed.

## Technical Stack

For TAO and subnet chart content, inspect:

- closed candle window
- 1D, 7D, 30D, and weekly returns where relevant
- daily or weekly close range
- volume versus recent average
- EMA 9 and EMA 21 for short trend
- EMA 50 and EMA 200 for broader trend
- RSI 14 for momentum and exhaustion
- MACD histogram for momentum confirmation
- Bollinger position for extension or compression
- support and resistance only when the endpoint supplies a reliable candle set

Use `scripts/taoswap_api.py tao-technical --currency usd` for TAO technical summaries from closed UTC daily rows.

Do not describe a daily close range as intraday high/low. TaoSwap `/price-history/` exposes daily price and volume rows, not full OHLC candles.

## dTAO And Subnet Stack

For subnet or alpha-token content, price alone is weak. Add as many of these fields as the source supports:

- netuid and subnet name
- price and recent returns
- market cap in TAO
- liquidity in TAO
- 24h volume in TAO
- volume to liquidity ratio
- buy/sell imbalance
- 1D and 7D TAO flow
- flow to liquidity
- flow to market cap
- slippage for a reference order, often 10 TAO
- active validators and miners
- emission or alpha reward context
- validator APY and validator identity, with caveat
- deregistration or churn proxy if available

Classify the market state:

- `constructive`: trend, flow, volume, and liquidity confirm each other.
- `extended`: price moved fast and momentum is strong, but RSI/Bollinger or volume suggests chasing risk.
- `mixed`: some fields confirm and others conflict.
- `fragile`: move exists, but liquidity, flow, or execution quality is weak.
- `degrading`: trend, flow, or liquidity are moving against the setup.

## Tiger Methodology To Absorb

From Tiger Research robust snapshots:

- robust score combines technical indicators and structural factors.
- useful technical inputs: EMA, RSI, MACD, Bollinger, market structure, price momentum, volume confirmation.
- useful structural inputs: flow, execution, network activity, emissions, liquidity, slippage, and deregistration proxy.
- anti-false-momentum filter matters: a move without flow, liquidity, or volume confirmation should be framed as fragile.

From Tiger strategy:

- dTAO momentum is price movement plus flow continuation plus rotation asymmetry.
- APY is a carry input, not a standalone buy signal.
- liquidity and slippage can destroy a chart setup.
- every idea needs invalidation before it becomes actionable.

## Content Translation

Turn analysis into content with this order:

1. lead with the concrete close, level, range, or subnet field
2. add one confirmation field
3. add one context field
4. state the next marker
5. avoid prediction language

Good content lines:

```text
$TAO closed the week at $289.07.

That was the highest daily close in the Monday-Sunday UTC window.

Volume was 37.1% above the previous week, while still below the prior 4-week average.
```

Weak content lines:

```text
TAO is showing strength.
Momentum is back.
This is a signal.
```

## Invalidation Language For Content

Use journal markers instead of trade calls:

- `next marker: acceptance above [level]`
- `risk marker: loss of [level] on rising volume`
- `confirmation marker: volume above [average]`
- `fragility marker: price up while volume, flow, or liquidity weakens`

Avoid:

- buy or sell instructions
- certain predictions
- exaggerated confidence from one candle
- calling a setup strong without volume or liquidity context

## Required Quality Gate

A TaoSwap market post is not ready until it has:

- one exact time window
- one closed-candle rule
- at least two related fields
- one concrete market interpretation
- one next marker
- source note outside the publishable copy
- no aphorism
- no negation-then-correction pattern
- no em dash or en dash punctuation

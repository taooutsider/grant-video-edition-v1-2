# TaoSwap API Data Reference

Use this file when content should be grounded in live or recent TaoSwap/Bittensor data. The API docs live at `https://api.taoswap.org/docs/` and load the current OpenAPI schema from `https://api.taoswap.org/schema/`.

## Rules

- Use read-only `GET` endpoints for content creation.
- Re-fetch `https://api.taoswap.org/schema/` before relying on endpoint details, because API docs may change.
- Do not use auth, logout, faucet `POST`, or any endpoint that modifies state unless the user explicitly asks and the task is operational rather than content creation.
- Treat API values as snapshots. Include retrieval date/time when quoting live numbers.
- For daily close, UTC close, daily journal, weekly journal, candle close, and technical-analysis content, exclude the current UTC date from daily history before selecting the latest daily close. A `/price-history/` row dated with today's UTC date is an in-progress snapshot until the UTC day ends.
- If the API includes a current-day row, name it internally as `partial_current_utc_day`; do not call it "close" or use it as the base row for daily-close copy.
- For a UTC daily close post, use the latest row where `row.date < current_utc_date`, then calculate 1D, 7D, 30D, 1Y, ranges, and volume comparisons from that closed-row set.
- For a UTC weekly close post, use Monday 00:00 UTC through Sunday 23:59:59 UTC as the completed week. Select the last fully completed week where `week_end_date < current_utc_date`, then use the Sunday daily close as the weekly close.
- Do not publish a weekly-close journal during an in-progress UTC week using current-week data. If the latest API row is dated with the current UTC day, exclude it first, then confirm the previous Sunday row exists.
- Check units and field meaning before turning numbers into claims. Avoid implying causality from a single endpoint.
- If using rankings, say what metric and endpoint the ranking came from.
- Do not publish account/coldkey portfolio examples unless the user supplied the address or the data is already public and relevant.
- Do not present APY, price, liquidity, dominance, or historical performance as a recommendation.

## Helper Script

Use `scripts/taoswap_api.py` for quick read-only API calls:

```bash
python3 scripts/taoswap_api.py schema
python3 scripts/taoswap_api.py get /home-stats/
python3 scripts/taoswap_api.py get /subnets/ --query page=1 --query page_size=10
python3 scripts/taoswap_api.py get /subnet-price-history/ --query netuid=1 --query resolution=D --query limit=7
python3 scripts/taoswap_api.py tao-daily-close --currency usd
python3 scripts/taoswap_api.py tao-weekly-close --currency usd
python3 scripts/taoswap_api.py tao-technical --currency usd
```

The script prints formatted JSON when the response is JSON. Use `curl` directly if the helper is inconvenient.

Use `tao-daily-close` for TaoSwap daily journal posts. It excludes the current UTC date, reports any excluded partial row, and returns the last fully closed UTC day plus comparison metrics.

Use `tao-weekly-close` for TaoSwap weekly journal posts. It excludes the current UTC date, builds the last completed Monday-Sunday UTC week from daily rows, reports any excluded partial row, and returns weekly close, comparison metrics, closed-row range, and volume context.

Use `tao-technical` for TAO chart posts that need closed-row RSI, EMA, MACD, Bollinger, volume ratio, and regime context. It excludes the current UTC date before calculating indicators.

## High-Value Endpoints For Content

Current schema observed on 2026-04-29:

- `GET /home-stats/`: network/product summary metrics, including root/subnet APY fields and aggregate stake fields. Use carefully; APY requires compliance caveats.
- `GET /subnets/`: aggregated subnet table. Useful for subnet snapshots, comparisons, product examples, and market literacy posts.
- `GET /subnets/{id}/`: single subnet details.
- `GET /subnets/{id}/history/?days=365|all`: daily subnet history, including emissions, miners, and holders according to docs.
- `GET /subnet-price-history/?netuid=1&resolution=60|D|W&from=...&to=...&limit=...`: OHLCV subnet price history.
- `GET /validators/`: validator table with stake, take, APY, delegators, dominance, and identity fields where available.
- `GET /validators/{id}/`: single validator details.
- `GET /validators/{id}/history/?days=365|all`: validator daily stake and delegator history.
- `GET /price-history/?currency=usd|eur&limit=N`: TAO price history.
- `GET /blocks/`, `GET /blocks/{id}/`, `GET /blocks/{id}/extrinsics/`, `GET /blocks/{id}/events/`: block, extrinsic, and event context for chain activity posts.
- `GET /extrinsics/`: filter by signer, module, call, category, block range, success, or netuid.
- `GET /events/`: filter event data by block, block range, section, or method.
- `GET /accounts/`: ranked accounts by total balance, with optional search. Use carefully for privacy and framing.
- `GET /accounts/wealth-distribution/`: wealth-tier distributions.
- `GET /account-transactions/?account=<ss58>&limit=100&offset=0`: account transaction history for a supplied coldkey.
- `GET /portfolio-balance/?account=<ss58>&days=365`: daily balance history for a supplied coldkey.
- `GET /portfolio-apy/?account=<ss58>`: portfolio APY for a supplied coldkey. Use with strong caveats.
- `GET /metagraph/{id}/`: subnet metagraph endpoint.
- `GET /halving/`: latest halving state.
- `GET /subnets/network-reg-cost/`: subnet registration cost history.
- `GET /identities/`: identities with embedded subnet/validator data when applicable.
- `GET /search/`: search endpoint.
- `GET /features/`: product feature flags or feature surface.
- `GET /notifications/`: notifications surface.
- `GET /idle-stakes/` and `GET /idle-stakes/lookup/`: idle stake surfaces.

## Data-Backed X Post Workflow

1. Decide the claim type: snapshot, trend, comparison, explainer, product workflow, or alert.
2. Pull the smallest relevant endpoint response.
3. Inspect field names and sample values before writing.
4. For daily-close and weekly-close posts, run the UTC close guard before any interpretation. Confirm the selected close date is earlier than the current UTC date, and confirm weekly posts use a completed Monday-Sunday UTC window.
5. Compare at least two related fields when making market literacy claims. Example: price change plus liquidity/pool/stake/holders context.
6. Write the post with a useful interpretation and a caveat.
7. Include an internal source note below the copy:

```markdown
Source note:
- Endpoint:
- Retrieved:
- Fields used:
- Caveat:
```

## Safe Claim Patterns

Use:

- "According to TaoSwap API data retrieved on [date]..."
- "This snapshot shows..."
- "One way to read this is..."
- "Check price, liquidity, emissions, holders, and validator context together."
- "This is a market-structure signal, not a recommendation."

Avoid:

- "This subnet is the best buy."
- "APY is guaranteed."
- "This validator is safest."
- "This price move proves..."
- "Whales are definitely..."

## Example Content Uses

Subnet education:

- Endpoint: `/subnets/` and `/subnets/{id}/history/`
- Angle: explain why price alone is a weak subnet signal.

Validator education:

- Endpoint: `/validators/` and `/validators/{id}/history/`
- Angle: explain take, stake, delegator count, dominance, and APY without ranking as advice.

Market snapshot:

- Endpoint: `/subnet-price-history/` plus `/subnets/{id}/`
- Angle: describe a movement and what else to check before acting.

TAO daily journal:

- Endpoint: `/price-history/?currency=usd`
- Guard: exclude the current UTC date before selecting the close.
- Angle: daily close, 1D/7D/30D/1Y comparison, range position, volume context, and tomorrow's journal marker.

TAO weekly journal:

- Endpoint: `/price-history/?currency=usd`
- Guard: exclude the current UTC date, then build the last completed Monday-Sunday UTC week.
- Angle: weekly close, week-over-week comparison, closed-row range, weekly volume, volume versus previous week and recent weekly average, and next week's journal marker.
- Caveat: `/price-history/` exposes daily rows. Do not describe daily close range as intraday candle high/low.

Product utility:

- Endpoint: `/home-stats/`, `/subnets/`, `/validators/`
- Angle: TaoSwap reduces tab-hopping by putting trading and exploration context near each other.

Chain activity:

- Endpoint: `/blocks/`, `/extrinsics/`, `/events/`
- Angle: explain recent activity in plain language with exact filters.

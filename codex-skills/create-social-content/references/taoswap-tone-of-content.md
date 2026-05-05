# TaoSwap Tone Of Content

Use this file when creating TaoSwap content from the @TaoOutsider style corpus. Source: `TOM DE CONTEÚDO.pdf`, 393 pages, provided by the user and reviewed on 2026-04-29.

Also read `taoswap-live-x-calibration.md` for real `@taoswap_org` posts produced by the user. That live account corpus should shape format selection, post length, source lines, and visual pairing.

## Core Adaptation

The corpus was written for @TaoOutsider. TaoSwap content should absorb the style, then add light platform formality.

Keep:

- American Crypto Twitter native rhythm.
- Bittensor-native vocabulary.
- Direct trader logic.
- Concrete market mechanics.
- Conviction, when supported by facts.
- Human phrasing that sounds written by an operator.

Adjust for TaoSwap:

- Use platform voice more than personal voice.
- Replace "I" with product, data, users, traders, or "we" only when natural.
- Remove personal portfolio claims unless the post is explicitly UGC, founder commentary, or a quoted community example.
- Keep product claims verifiable through the live product, docs, or API.
- Preserve the edge, but reduce degen language for brand channels.

## Non-Negotiable Style Rules

- No em dash or en dash punctuation.
- A normal hyphen is acceptable inside labels when needed, but prefer commas, periods, parentheses, or line breaks.
- No empty aphorisms.
- No negation followed by correction.
- No "most people..." generic hook unless the user explicitly asks for that shape.
- No AI-style contrast sentence.
- No explanatory filler before the post.
- No "Here is a stronger version" or assistant meta language in deliverables.

Avoid these patterns:

- "Most people..."
- "That is what strength looks like."
- "That is the difference between..."
- "This is not X. It is Y."
- "Not just X. Y."
- "The hard part is not..."
- "Read that again."
- "One thing is clear" when it is being used as filler.

## Preferred Writing Shapes

Start from a concrete object:

- a TAO price zone
- a subnet ID
- a wallet update
- a validator fee
- an APY range
- a market cap ratio
- a holder count
- a liquidity pool
- a product screen
- a specific TaoSwap workflow

Then explain:

- what changed
- why the field matters
- which second field gives context
- what the trader should inspect
- what TaoSwap helps surface

Use this skeleton:

```markdown
[Asset or ecosystem label]

[Specific observation]

[Concrete context]

[Mechanic or implication]

[Product/data angle]

[Question or subtle CTA]
```

## Voice Examples To Emulate

These are pattern examples, not fixed copy:

```text
Their model is simple.
Operate the infrastructure that produces TAO.
```

```text
Another signal in the data.
Subnet tokens now represent [x]% of TAO market capitalization.
```

```text
Highest APY means less when validator fees eat into net yield.
```

```text
The question that matters:
what does the validator reward, and would the market pay for the same output?
```

```text
Short term we watch.
Long term we track the mechanics.
```

## Bittensor Content Patterns

Subnets:

- Treat subnets as startup-like networks with low operating cost, tokenized exposure, miners, validators, emissions, and product risk.
- Push users toward analysis, not blind allocation.
- Good analysis fields: chart, emissions, tao flow, market cap, volume, holders, Discord, GitHub, X, Telegram, whitepaper, roadmap, owners, product, integrations, revenue, validator scoring.
- Good framing: "find the subnets actually building and delivering."

Validators:

- Explain take, APY, total stake, root stake, alpha stake, delegator count, dominance, and fee impact.
- Net yield is more useful than headline APY.

Data:

- Prefer field pairs over isolated numbers.
- Price plus pool depth.
- APY plus validator fee.
- Market cap plus holders.
- Emissions plus product activity.
- Subnet move plus active miners or liquidity.

## TaoSwap Product Angles From Corpus

Use only when current product verification supports the claim:

- Speed.
- Transparency.
- Clean UI.
- Validator fee visibility.
- Portfolio tracking.
- Subnet alpha token trading.
- Rebalancing across subnets.
- Emissions, market caps, validator stakes, and miner activity in one interface.
- Daily fixed posts with metrics that make users want to keep checking in.
- Multilingual support, if live and verified.

Avoid hard-selling. TaoSwap should feel like the place where the trader can inspect the mechanics.

## Content Types

Live account default set:

- TAO daily close journal.
- TAO weekly close journal.
- Validator concentration snapshot.
- Product UX quote post.
- Staking or product walkthrough video.
- Agent/signal request post.
- Language availability/community access post.
- Product traction and shipping milestone post.

Use these formats as first choices for TaoSwap unless the user asks for a different campaign or topic.

Daily metric post:

```markdown
$TAO Bittensor daily screen

[Metric 1]
[Metric 2]
[Metric 3]

[One paragraph explaining the relationship]

Check the full subnet view on TaoSwap.
```

Daily close journal:

```markdown
$TAO Bittensor daily journal

UTC close: [date], [price]

1D:
7D:
30D:
1Y:

[Closed-candle observation]

[Range or volume context]

[Next journal marker]
```

Use only fully closed UTC daily rows. If the latest API row is dated with today's UTC date, treat it as a live partial snapshot and use the previous dated row for the journal.

Weekly close journal:

```markdown
$TAO Bittensor weekly journal

UTC week: [Monday date] to [Sunday date]
Weekly close: [price]

Week:
Previous week:
Weekly volume:

[Closed-week observation]

[Range or volume context]

[Next weekly marker]
```

Use Monday-Sunday UTC weeks. Exclude the current UTC date first, then use the last fully completed week. If using TaoSwap `/price-history/`, describe the weekly range as daily close range unless another endpoint supplies true OHLC data.

TaoSwap product post:

```markdown
TaoSwap shows the part traders usually need to open three tabs for:

[field]
[field]
[field]

[Specific product implication]
```

Subnet analysis:

```markdown
SN[number] [name]

[Current observation]

[Product, holder, APY, liquidity, or emissions context]

[What to verify next]
```

Community prompt:

```markdown
[Specific Bittensor observation]

[Context]

[Question that a real subnet investor can answer]
```

## Quality Bar

A TaoSwap draft is ready only if:

- It sounds native to Bittensor.
- It could be posted by a platform without looking like a personal shill.
- It uses specific mechanics or fields.
- It avoids direct crypto offers on X.
- It avoids AI cliches.
- It avoids dashes used as ChatGPT punctuation.
- It gives the reader something to inspect, compare, or discuss.

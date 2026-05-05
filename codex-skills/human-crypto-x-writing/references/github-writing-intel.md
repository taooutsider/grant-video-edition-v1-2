# GitHub Writing Intel

This reference summarizes GitHub material useful for American-English X/Crypto Twitter writing and anti-AI language filtering. Use it as methodology, not as copy.

## High-Value Sources

1. AI Writing Tropes to Avoid
- Source: `https://gist.github.com/ossa-ma/f3baa9d25154c33095e22272c631f5a1`
- Value: strongest source found for structural AI writing tells.
- Absorb: magic adverbs, filler transitions, superficial present-participle analysis, false ranges, over-short dramatic fragments, em dash addiction, bold-first bullets, unicode decoration, summary loops, dead metaphor repetition, signposted conclusions, false exclusivity.

2. DeSlop
- Source: `https://github.com/AUAggy/deslop`
- Value: useful product pattern. It rewrites with a strict ruleset, returns a diff, and explains every change.
- Absorb: a TaoSwap draft should be scanned, rewritten, then checked again. The skill should report what changed only outside publishable copy.

3. llm-cliches
- Source: `https://github.com/nanxstats/llm-cliches`
- Value: small, MIT-licensed list of common LLM cliche words.
- Absorb: use as a compact denylist, not as a complete writing guide.

4. Social Media Skills by BlackTwist
- Source: `https://github.com/blacktwist/social-media-skills`
- Value: useful architecture for separating hook writer, post writer, thread writer, context, and analytics.
- Absorb: hook generation as a separate step. For X, hooks should be short, specific, and culturally native.
- Caution: generic "viral" framing, hashtag advice, and broad social-media patterns are weaker for TaoSwap. TaoSwap should use Bittensor data tension rather than engagement tricks.

5. Humanize Writing Assistant Prompt
- Source: `https://gist.github.com/JamesN-dev/d190b0c4694287df08c7a80e837c4596`
- Value: simple rewrite principles.
- Absorb: direct, concise, honest, natural, no hype.

6. GPT Instructions to not sound like GPT
- Source: `https://gist.github.com/miglen/3194fd0924cac81e6d3d735852d5e00f`
- Value: practical banned-word and banned-pattern list.
- Absorb: avoid buzzwords, formal transitions, rhetorical Q&A, excessive excitement, and em dashes.

## TaoSwap Adaptation

TaoSwap should not chase generic virality.

TaoSwap X posts should earn attention through:

- exact level
- closed candle window
- range
- volume
- flow
- liquidity
- APY plus fee or validator context
- slippage
- risk marker
- next marker
- product screen

Use hook formulas only when they point to one of those concrete objects.

## What To Reject

Reject GitHub prompt packs that require:

- clickbait as default
- 3-5 hashtags on every X post
- emoji-heavy formatting
- fake controversy
- "viral" with no audience model
- generic thread templates
- motivational endings

## Operational Rule

For important TaoSwap posts:

1. Write from data.
2. Pass through the human writing gate.
3. Run `scripts/ai_tic_scan.py`.
4. Rewrite flagged lines.
5. Publish only the cleaned post plus source note.

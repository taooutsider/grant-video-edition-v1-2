---
name: human-crypto-x-writing
description: "Humanize and sharpen American-English Crypto Twitter/X writing, especially for TaoSwap, Bittensor, TAO, dTAO, subnet, validator, DeFi, and market-analysis content. Use as the final writing gate when content must avoid AI language tics, generic hooks, empty aphorisms, over-polished LinkedIn tone, and template-like ChatGPT phrasing while still being clear, engaging, and publishable."
---

# Human Crypto X Writing

Use this skill as the final writing gate for American-English crypto X content. It does not replace analysis. It turns a verified market, product, or ecosystem read into writing that sounds like a human operator on Crypto Twitter.

## Core Job

Make the copy feel:

- specific
- current
- technically literate
- human
- slightly opinionated
- native to crypto X
- free of AI-language residue

Do not make it cute, literary, or generic.

## Workflow

1. Start from the actual analysis, not from a hook template.
2. Identify the concrete object: price level, subnet, validator field, liquidity pool, flow, APY, product screen, wallet action, or chart structure.
3. Write the first line around that object.
4. Add one context field that changes the read.
5. Add one implication or next marker.
6. Cut all explanation that sounds like it was written to prove competence.
7. Run the AI-tic kill list.
8. Run the read-aloud test.
9. For important TaoSwap posts, run `scripts/ai_tic_scan.py` on the draft and rewrite until the scanner is clean or every remaining hit is intentional.

If the source material is weak, write a smaller post. Do not inflate weak analysis with confident language.

## GitHub Intelligence

Read `references/github-writing-intel.md` when improving this skill, creating a new writing filter, or diagnosing why a post still sounds AI-written.

Best findings absorbed:

- AI writing tropes are often structural, not just banned words.
- The most useful filter catches filler transitions, fake contrast, ornamental punctuation, tricolon stacking, false exclusivity, and generic hook patterns.
- Social hook systems are useful only when the hook is backed by real data or tension.
- For TaoSwap, hook quality comes from market specificity, not from generic virality formulas.

## AI-Tic Kill List

Remove these patterns unless the user explicitly requests them:

- "quietly" as a magic adverb
- "deeply" as a magic adverb
- "fundamentally" as filler
- "notably"
- "importantly"
- "it's worth noting"
- "worth noting"
- "interestingly"
- em dash or en dash punctuation
- unicode arrows used as decoration
- smart quotes
- "not just"
- "not X, but Y"
- "X is not Y. It is Z."
- "the difference between"
- "noise and signal"
- "That is what strength looks like."
- "Read that again."
- "Most people..." as a generic opener
- "The reality is..."
- "Here is why..."
- "Let's break it down."
- "In today's fast-paced..."
- "as the ecosystem evolves"
- "in the ever-changing landscape"
- "unlock"
- "game-changer"
- "seamless"
- "robust"
- "delve"
- "leverage" as filler
- "ecosystem" repeated without a concrete field
- "revolutionize"
- "supercharge"
- "next level"
- "powerful tool"
- "important to note"
- "whether you are a beginner or..."
- "at the end of the day"
- "this matters because" when it is a lazy bridge
- "one thing is clear"
- "keep an eye on" without a level or metric
- "in conclusion"
- "to sum up"
- "despite these challenges"
- "and this is the part nobody talks about"
- "what most people miss" unless the claim is genuinely non-obvious and proved

Also remove:

- fake certainty
- generic hype
- motivational endings
- excessive line breaks used to manufacture drama
- corporate polish
- content that sounds like a webinar caption

## Crypto X Voice

Use:

- concrete nouns
- short verbs
- exact numbers
- visible time windows
- trader-native fields
- restrained conviction
- direct statements
- clean line breaks

Good rhythm:

```text
$TAO closed the week at $289.07.

That was the highest daily close in the Monday-Sunday UTC window.

Volume was 37.1% above the previous week.

Next marker:
acceptance above $289 with volume follow-through.
```

Bad rhythm:

```text
$TAO is showing real strength.

This is not just another move.
It is a signal that momentum is returning.

That is the difference between noise and conviction.
```

## Engagement Without Bait

Engagement should come from useful tension, not engagement bait.

Use tensions like:

- price up, volume lagging
- APY high, liquidity thin
- flow positive, chart extended
- validator APY strong, fee or stake concentration unclear
- subnet narrative strong, product proof weak
- weekly close strong, broader range unresolved

Good comment prompts:

- "Which field would you check next, flow or liquidity?"
- "What level are you using for weekly acceptance?"
- "Which subnet screen should we journal next?"

Avoid:

- "Thoughts?"
- "Agree?"
- "Are you bullish?"
- "Tag someone..."
- hashtag blocks

## First-Line Rules

The first line should usually contain one of:

- a ticker plus level
- a subnet plus field
- a validator/APY field
- a product screen
- a market structure observation
- a direct Bittensor mechanic

Strong:

```text
$TAO closed the UTC week at $289.07.
```

```text
SN97 has APY, flow, and execution risk on the same screen.
```

```text
High APY means less when 10 TAO slippage eats the setup.
```

Weak:

```text
Crypto markets move fast.
```

```text
Bittensor is changing the game.
```

```text
Traders need better signals.
```

## Hook Rules From GitHub Research

Useful hook families:

- contrarian, only when the post has proof
- data, when the number is exact and relevant
- bold claim, when the body can defend it
- question, when it is specific and not engagement bait
- confession, only for founder/personal voice

For TaoSwap brand posts, prefer:

- data hook
- market-structure hook
- product-screen hook
- operator question

Avoid generic hook formulas that would fit any niche.

## Editing Pass

Before showing the post, ask:

- Could a real Bittensor trader have written this?
- Does every line carry a field, mechanic, implication, or next marker?
- Did I use an AI bridge phrase?
- Did I over-explain?
- Did I make a claim bigger than the data?
- Is the CTA specific or unnecessary?
- Would this sound normal if read aloud by an American crypto operator?
- Did the AI-tic scanner flag anything?

If any answer fails, rewrite.

## Output Contract

Return publish-ready copy first.

Add source notes, assumptions, compliance notes, or variants outside the post. Do not mix assistant commentary into the publishable text.

For TaoSwap market posts, the post should be in English by default. Speak Portuguese around the post if the user is Portuguese-speaking.

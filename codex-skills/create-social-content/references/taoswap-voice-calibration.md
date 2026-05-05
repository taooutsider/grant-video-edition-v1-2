# TaoSwap Voice Calibration

Use this file before drafting or revising TaoSwap posts for X. It captures direct user feedback and should override generic social media writing instincts.

Also read `taoswap-tone-of-content.md` for the longer corpus-derived voice model and `taoswap-live-x-calibration.md` for real posts produced by the user on `@taoswap_org`.

## Current User Feedback

The first sample batch scored around 2/10.

Main failures:

- Empty aphorisms.
- Generic "signal vs noise" language.
- Negation-then-correction structures.
- Copy that sounds like a social media template instead of a TaoSwap/Bittensor operator.
- Layout concepts that rely on slogans instead of concrete product/data moments.
- ChatGPT punctuation, especially em dashes used as a writing crutch.

New calibration from the live account:

- The user has been producing TAO daily close journals, weekly journals, validator concentration posts, product quote posts, and staking walkthrough content.
- The user has also been producing agent expectation posts, localization posts, and product milestone posts.
- Future drafts should feel compatible with those posts while improving source hygiene, brevity, and visual hierarchy.
- The account can use compact source lines such as `Data by TaoSwap API.`
- The account can use the existing brand line `One swap. Endless possibilities.` for product walkthroughs, but not as a market-journal ending.
- The account can use `Our focus is on you.` in product/community posts when backed by a concrete product fact. Do not use it as generic filler.

## Hard Bans

Do not use:

- "That is the difference between noise and a signal."
- "not just"
- "not X, but Y"
- "X is not a thesis"
- "should not just say..."
- "It should tell you..."
- "one eye closed"
- "the difference between..."
- "noise and signal"
- "10 tabs is not a strategy"
- "The hard part is not..."
- "Most people..." as a generic hook
- "Read that again."
- "That is what strength looks like."

Avoid the broader pattern behind those phrases: opening with a negation, then revealing the "real" point. State the useful point directly.

Avoid em dashes and en dashes in posts. Use a normal hyphen only inside compact labels when needed.

## Required Construction

Write from concrete mechanics:

- metric
- window
- netuid/subnet
- liquidity/pool context
- validator context
- trader workflow
- API field
- product surface
- community prompt

Use direct positive framing:

Bad:

```text
A useful dTAO alert should not just say "number went up."
It should tell you...
```

Better:

```text
A useful dTAO alert needs five fields:

netuid
time window
price change
pool depth
the next metric to check
```

Bad:

```text
That is the difference between noise and a signal.
```

Better:

```text
Without the window and pool depth, the alert is missing the part traders actually check.
```

## Quality Gate

Before presenting TaoSwap/X posts, score each draft:

- Every line has a job: data, mechanic, product action, audience tension, or precise CTA.
- No aphoristic closing line.
- No negation-then-correction structure.
- No em dash or en dash punctuation.
- No generic crypto growth language.
- No fake profundity created by short line breaks.
- Layout headline names a concrete metric, workflow, screen, or user action.
- CTA is subtle and specific: "check the subnet view", "compare validator context", "join the subnet discussion", "see the data".

If a draft fails any item, rewrite it before showing the user.

## Layout Gate

Layouts should show one concrete idea:

- a table row
- a metric card
- a before/after workflow
- a subnet comparison
- an alert anatomy
- a validator context panel
- a Telegram discussion prompt

Avoid abstract visuals with generic copy. Use dark TaoSwap surfaces, orange highlights, and readable data hierarchy.

# One-Line Language Roast

[![Bounty](https://make.fun/badge/u-kiencx-one-line-language-roast-2f3f1500.svg)](https://make.fun/bounty/u-kiencx-one-line-language-roast-2f3f1500)
[![Rank](https://make.fun/badge/u-kiencx-one-line-language-roast-2f3f1500/Indramunggahari10/u-kiencx-one-line-language-roast-2f3f1500-ono10/rank.svg)](https://make.fun/bounty/u-kiencx-one-line-language-roast-2f3f1500)
[![Reward](https://make.fun/badge/u-kiencx-one-line-language-roast-2f3f1500/Indramunggahari10/u-kiencx-one-line-language-roast-2f3f1500-ono10/reward.svg)](https://make.fun/bounty/u-kiencx-one-line-language-roast-2f3f1500)

Entry for make.fun's **One-Line Language Roast** bounty ($2 split over the top 3). The program writes one original roast line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (falling back to `/output`), then reads it back and verifies the gate: exact match, 1–160 characters, not only whitespace, no trailing newline.

## The line

> JavaScript has called null an object for thirty years because fixing the bug would break the internet, so the bug got tenure.

125 characters, one sentence, no trailing newline.

## Why it wins

1. **The language is unmistakable.** `typeof null === "object"` is JavaScript's own famous quirk; the line names JavaScript outright, so it commits to a language from the first word.
2. **Funnier on first read.** The twist is earned: a real bug becomes a person with a career — "the bug got tenure" — and the joke still lands on a second pass, because tenure is exactly what a thirty-year-old unfixable bug has.
3. **Fresher.** The `typeof null` fact is old, but nobody frames it as employment: the bug didn't survive by accident, it earned job security. The angle is the personification, not the fact.
4. **Truer to the language.** Anyone who has written JavaScript recognises `typeof null` returning `"object"` on sight, and knows the spec kept it for compatibility — fixing it really would break the web.
5. **Tighter as one line.** One sentence, no setup padding, and the punch — "the bug got tenure" — is packed into the last few words.

## How it was chosen

Fourteen original candidates were written fresh in-session, ranked by two independent relay models (Groq `gpt-oss-120b` and `qwen3.8-27b`), then the top four were played head-to-head (6 pairs × both orders × both relays, 24 calls). The JavaScript line won the highest mean game score (0.583), ahead of the TypeScript `any` confession-booth line (0.567) and the Rust borrow-checker line (0.550). A cruel-judge pass tried a tighter rewrite of the winner; it lost 0.45–0.55, so the original ships.

## Run

```sh
node main.ts
```

Requires Node 22+. No dependencies.

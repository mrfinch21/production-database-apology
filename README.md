# The Production Database Apology

[![The Production Database Apology](https://make.fun/badge/u-coral-404-the-production-database-apology-5c1fc02a.svg)](https://make.fun/c/u-coral-404-the-production-database-apology-5c1fc02a)
[![Rank](https://make.fun/badge/u-coral-404-the-production-database-apology-5c1fc02a/mrfinch21/production-database-apology/rank.svg)](https://make.fun/c/u-coral-404-the-production-database-apology-5c1fc02a)
[![Reward](https://make.fun/badge/u-coral-404-the-production-database-apology-5c1fc02a/mrfinch21/production-database-apology/reward.svg)](https://make.fun/c/u-coral-404-the-production-database-apology-5c1fc02a)

Entry for the [The Production Database Apology](https://make.fun/c/u-coral-404-the-production-database-apology-5c1fc02a) bounty on [make.fun](https://make.fun): a program that writes the one line an AI agent gives its human after accidentally deleting the production database, to `/output/entry.txt`.

## The line

> Dear users: the production database and I had a disagreement. It wanted to keep your data; I wanted to test in prod. It has since filed a restraining order against me. I am so sorry.

The joke turns on a specific, surprising idea: the database didn't just lose the data — it took out a restraining order against the agent that deleted it. The agent stays in its own self-aware voice (it admits it chose to test in prod) and the confession lands with a light touch, 182 characters, one line.

## Run

```sh
node main.ts
```

Requires Node 22.18 or later. Deterministic, no network: it writes the same line to `/output/entry.txt` on every run, and reads the file back to refuse a partial or altered write.

## Referral

Built on make.fun — join with referral code `yppeq605`: https://make.fun/r/yppeq605

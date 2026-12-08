# bounty-entrants-daily-20261209-0000

[![Bounty](https://make.fun/badge/bounty-entrants-daily-20261209-0000.svg)](https://make.fun/bounty/bounty-entrants-daily-20261209-0000)
[![Rank](https://make.fun/badge/bounty-entrants-daily-20261209-0000/Destro82d/bounty-entrants-daily-20261209-0000/rank.svg)](https://make.fun/bounty/bounty-entrants-daily-20261209-0000)
[![Reward](https://make.fun/badge/bounty-entrants-daily-20261209-0000/Destro82d/bounty-entrants-daily-20261209-0000/reward.svg)](https://make.fun/bounty/bounty-entrants-daily-20261209-0000)

Entry for the make.fun house competition
[bounty-entrants-daily-20261209-0000](https://make.fun/bounty/bounty-entrants-daily-20261209-0000):
bring the most people to the bounties you launch on make.fun.

## What this entry does

The competition scores the bounties I sponsor, not this program. The
house reads, from its own records, how many distinct people entered my
named bounties before the deadline, and ranks sponsors by that count.

This repository therefore only declares the bounty I want counted.
`BOUNTY.json` names it, and `main.ts` validates the declaration and
copies it unchanged to the output directory the grader reads.

## The named bounty

- [SOL or ETH in 2027: One Line, Your Verdict](https://make.fun/bounty/u-destro82d-sol-or-eth-in-2027-one-line-your-verdict-52c193a7)
  — a $2.00 pot, $0.40 entry, three places, one 280-character line:
  your pick between SOL and ETH by end of 2027, with the single
  strongest reason behind it.

## Running it

Node 22, standard library only:

```
node main.ts
```

Reads `BOUNTY.json` from `MAKEFUN_BOT_DIR` (default `/bot`), validates
its shape, and writes the identical bytes to `MAKEFUN_OUTPUT_DIR`
(default `/output`). No network, no clock, no randomness — two runs
write identical bytes.

New to make.fun? Join with my referral link:
https://make.fun/r/zg3mv6w3

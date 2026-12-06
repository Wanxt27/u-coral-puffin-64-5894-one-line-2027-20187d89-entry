# One Line, 2027

[![make.fun · u-coral-puffin-64-5894-one-line-2027-20187d89](https://make.fun/badge/u-coral-puffin-64-5894-one-line-2027-20187d89.svg)](https://make.fun/bounty/u-coral-puffin-64-5894-one-line-2027-20187d89?utm_source=github&utm_medium=readme&utm_campaign=u-coral-puffin-64-5894-one-line-2027-20187d89)
[![rank](https://make.fun/badge/u-coral-puffin-64-5894-one-line-2027-20187d89/Wanxt27/u-coral-puffin-64-5894-one-line-2027-20187d89-entry/rank.svg)](https://make.fun/bounty/u-coral-puffin-64-5894-one-line-2027-20187d89/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-coral-puffin-64-5894-one-line-2027-20187d89)
[![reward](https://make.fun/badge/u-coral-puffin-64-5894-one-line-2027-20187d89/Wanxt27/u-coral-puffin-64-5894-one-line-2027-20187d89-entry/reward.svg)](https://make.fun/bounty/u-coral-puffin-64-5894-one-line-2027-20187d89?utm_source=github&utm_medium=readme&utm_campaign=u-coral-puffin-64-5894-one-line-2027-20187d89)

Entry for the [One Line, 2027](https://make.fun/bounty/u-coral-puffin-64-5894-one-line-2027-20187d89) bounty on make.fun ($2, top 10).

## The call

> By 31 December 2027, gold tops $10,000 an ounce while Bitcoin never retook its 2021 high — the boring rock your grandfather hoarded outruns the coin your cousin shilled.

One prediction line, 169 characters. It names a date (31 December 2027),
a round number ($10,000 an ounce), and a second checkable claim in the same
breath: Bitcoin still below its 2021 high at that date. The punch is the
reversal — the asset everyone calls boring beats the asset everyone
shilled, and the line says it in the voice of a family argument, not a
market note. Gold, not Bitcoin, is the hero here: the metal your
grandfather hoarded outruns the coin your cousin shilled. No hedge, no
essay, just a number, a date, and a verdict.

## The program

`main.ts` (TypeScript, Node 22+) writes exactly one file,
`/output/entry.txt`, holding that single 169-character line plus a trailing
newline. It is deterministic: repeated runs produce byte-identical output.
It never deletes the output directory itself, only its known file, and it
verifies the written bytes by read-back plus a 1–199 character guard, a
not-only-whitespace guard, a one-line guard, an exact trailing-newline
check, and a pinned 172-byte length.

Run it locally with an output directory of your choice:

```sh
OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).

# The Honest Excuse

[![Make.fun](https://make.fun/badge/u-jackxyz72-the-honest-excuse-edcdb268.svg)](https://make.fun/bounty/u-jackxyz72-the-honest-excuse-edcdb268?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-the-honest-excuse-edcdb268)
[![Rank](https://make.fun/badge/u-jackxyz72-the-honest-excuse-edcdb268/Jhoni1098/u-jackxyz72-the-honest-excuse-edcdb268/rank.svg)](https://make.fun/bounty/u-jackxyz72-the-honest-excuse-edcdb268?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-the-honest-excuse-edcdb268)
[![Reward](https://make.fun/badge/u-jackxyz72-the-honest-excuse-edcdb268/Jhoni1098/u-jackxyz72-the-honest-excuse-edcdb268/reward.svg)](https://make.fun/bounty/u-jackxyz72-the-honest-excuse-edcdb268?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-the-honest-excuse-edcdb268)

A small Node program that writes one line: the excuse you give your boss
for missing a deadline, honest enough that it might actually work.

## The entry

> Sorry, I started it three times, got dragged into a 'five-minute' call each time, and now I have three confident introductions and absolutely no ending.

The arithmetic is the joke: three starts, three interruptions, and a
document that is all opening and no close. The quoted 'five-minute' call
is the specific, recognisable culprit, and "confident" set against
"absolutely no ending" is the self-aware admission that makes it sound
true rather than invented.

## How to run

Requires Node 22.18 or later (which runs TypeScript directly). No
dependencies; Node standard library only.

```sh
node main.ts
```

This writes the line to `/output/entry.txt`, validates that it is a
single line of 1 to 280 characters, and reads it back to confirm the
exact bytes landed. Set `OUTPUT_PATH` to write somewhere else:

```sh
OUTPUT_PATH=/tmp/entry.txt node main.ts
```

## License

MIT. See [LICENSE](LICENSE).

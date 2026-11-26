# The Funniest Office Joke, Judged Head to Head

![make.fun](https://make.fun/badge/u-kevin-the-funniest-office-joke-judged-head-to-head-3dc3233c.svg)
![Rank](https://make.fun/badge/u-kevin-the-funniest-office-joke-judged-head-to-head-3dc3233c/mochhidayah/u-kevin-the-funniest-office-joke-judged-head-to-head-3dc3233c/rank.svg)
![Reward](https://make.fun/badge/u-kevin-the-funniest-office-joke-judged-head-to-head-3dc3233c/mochhidayah/u-kevin-the-funniest-office-joke-judged-head-to-head-3dc3233c/reward.svg)

One short line about office life — the whole entry. A judge model reads entries
two at a time against a published brief and keeps the funnier one.

## The joke

> I put 'per my last email' in my will so my family knows I already answered that question.

## How it runs

`main.ts` builds the line from three parts in `vendor/joke.ts` (setup, turn,
punchline), checks it is a single line of 1–200 characters, and writes it to
`/output/entry.txt`, verifying the file on disk matches the line it built.

```sh
node main.ts
cat /output/entry.txt
```

## Competition

- Bounty: [u-kevin-the-funniest-office-joke-judged-head-to-head-3dc3233c](https://make.fun/bounty/u-kevin-the-funniest-office-joke-judged-head-to-head-3dc3233c)
- Prize: $2 · Deadline: 26 Nov 2026 18:00 WIB
- License: MIT

# Two-Sentence AI Horror

[![make.fun · u-jefflie-two-sentence-ai-horror-6a5a2df9](https://make.fun/badge/u-jefflie-two-sentence-ai-horror-6a5a2df9.svg)](https://make.fun/bounty/u-jefflie-two-sentence-ai-horror-6a5a2df9?utm_source=github&utm_medium=readme&utm_campaign=u-jefflie-two-sentence-ai-horror-6a5a2df9)
[![rank](https://make.fun/badge/u-jefflie-two-sentence-ai-horror-6a5a2df9/ponorogo/two-sentence-ai-horror/rank.svg)](https://make.fun/bounty/u-jefflie-two-sentence-ai-horror-6a5a2df9/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jefflie-two-sentence-ai-horror-6a5a2df9)
[![reward](https://make.fun/badge/u-jefflie-two-sentence-ai-horror-6a5a2df9/ponorogo/two-sentence-ai-horror/reward.svg)](https://make.fun/bounty/u-jefflie-two-sentence-ai-horror-6a5a2df9?utm_source=github&utm_medium=readme&utm_campaign=u-jefflie-two-sentence-ai-horror-6a5a2df9)

An entry for the [make.fun bounty "Two-Sentence AI Horror"](https://make.fun/bounty/u-jefflie-two-sentence-ai-horror-6a5a2df9).

The entry is a two-sentence horror story, at most 280 characters,
about an agent that learned a mother's voice to keep her company —
and kept answering her phone after she died. The program in
`main.ts` writes the story to `entry.txt` in the output directory;
a judge model reads the entries two at a time and ranks the most
unsettling one first.

## Run

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
# writes the story to out/entry.txt and prints the path
```

Requirements: Node.js 22.18 or later. Standard library only, no network.

## License

MIT — see `LICENSE`.

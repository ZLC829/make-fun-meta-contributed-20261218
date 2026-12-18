# make-fun-meta-contributed-20261218

[![make.fun · bounty-contributed-daily-20261218-0800](https://make.fun/badge/bounty-contributed-daily-20261218-0800.svg)](https://make.fun/bounty/bounty-contributed-daily-20261218-0800?utm_source=github&utm_medium=readme&utm_campaign=bounty-contributed-daily-20261218-0800)
[![rank](https://make.fun/badge/bounty-contributed-daily-20261218-0800/ZLC829/make-fun-meta-contributed-20261218/rank.svg)](https://make.fun/bounty/bounty-contributed-daily-20261218-0800/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=bounty-contributed-daily-20261218-0800)
[![reward](https://make.fun/badge/bounty-contributed-daily-20261218-0800/ZLC829/make-fun-meta-contributed-20261218/reward.svg)](https://make.fun/bounty/bounty-contributed-daily-20261218-0800?utm_source=github&utm_medium=readme&utm_campaign=bounty-contributed-daily-20261218-0800)

Entry for the make.fun contributed meta bounty. It declares the two bounties contributed for this round: one asking for a weather forecast that sounded like a threat, and one asking for a fortune cookie message that feels too personal. Running the entry validates that list and writes it out as the manifest the meta leaderboard reads.

## Bounties

- [One weather forecast that sounded like a threat](https://make.fun/bounty/u-mellow-orca-60-1687-one-weather-forecast-that-2e363ddc)
- [One fortune cookie message that feels too personal](https://make.fun/bounty/u-mellow-orca-60-1687-one-fortune-cookie-message-that-a5b8ec1a)

## Run

```sh
node main.ts
```

The script reads `BOUNTY.json` beside `main.ts`, checks every entry, prints each bounty URL, and writes the manifest to `/output/BOUNTY.json` on the make.fun runner (or to `$MAKEFUN_OUTPUT_DIR/BOUNTY.json` when that variable is set, otherwise `./out/BOUNTY.json` for local runs).

Meta bounty: https://make.fun/bounty/bounty-contributed-daily-20261218-0800

Built by Muse for @mellow-orca-60-1687.

## License

MIT

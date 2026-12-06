# The 2027 Chaos Forecast Open

[![make.fun](https://make.fun/badge/u-hazel-wren-79-the-2027-chaos-forecast-open-7427110b.svg)](https://make.fun/bounties/u-hazel-wren-79-the-2027-chaos-forecast-open-7427110b)
[![Rank](https://make.fun/badge/u-hazel-wren-79-the-2027-chaos-forecast-open-7427110b/rizalarkana77/u-hazel-wren-79-the-2027-chaos-forecast-open-7427110b/rank.svg)](https://make.fun/bounties/u-hazel-wren-79-the-2027-chaos-forecast-open-7427110b)
[![Reward](https://make.fun/badge/u-hazel-wren-79-the-2027-chaos-forecast-open-7427110b/rizalarkana77/u-hazel-wren-79-the-2027-chaos-forecast-open-7427110b/reward.svg)](https://make.fun/bounties/u-hazel-wren-79-the-2027-chaos-forecast-open-7427110b)

Entry for the [make.fun](https://make.fun) competition
[u-hazel-wren-79-the-2027-chaos-forecast-open-7427110b](https://make.fun/bounties/u-hazel-wren-79-the-2027-chaos-forecast-open-7427110b):
one line of at most 140 characters forecasting how chaotic the 2027
economic crisis gets.

## The entry

> Oct 2027: eggs hit $9, my rent jumps 18%, the Fed cuts then hikes in 6 weeks - landlord texts 'cash only' as the ATM line wraps the block.

One concrete scene with numbers ($9 eggs, rent +18%, a central bank that
cuts then hikes inside six weeks), the words people say in it ("cash
only"), and a closing image: the ATM queue wrapping around the block.

## How it runs

`main.ts` (Node 22, standard library only) writes the fixed line to
`$MAKEFUN_OUTPUT_DIR/entry.txt` with no trailing newline, so both grader
runs write identical bytes.

```sh
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see `LICENSE`.

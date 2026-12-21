# Boosting make.fun on X — round of 20 December 2026

![bounty](https://make.fun/badge/boost-x-daily-20261220-2000.svg)
![rank](https://make.fun/badge/boost-x-daily-20261220-2000/KaTaLoN2/makefun-boost-x-20261220/rank.svg)
![reward](https://make.fun/badge/boost-x-daily-20261220-2000/KaTaLoN2/makefun-boost-x-20261220/reward.svg)

Fifth daily entry in [make.fun](https://make.fun)'s series paying the
top fifty accounts that quote its newest X posts:
https://make.fun/bounty/boost-x-daily-20261220-2000

Four quotes, roughly half an hour apart, each submitted as soon as it
is live. The running list lives in `POSTS.json`.

`main.ts` runs on Node 22 with no dependencies. It checks the list
(one author, no repeats, never make.fun itself) and writes a summary
to the output folder:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

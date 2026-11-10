# Chess win / loss counter

The public score is two numbers in one Upstash Redis database. Opening the chess preview reads them. A finished checkmate adds one. Draws are ignored. A win means the visitor, playing White, checkmated Black.

Until the placeholders in `.env.local` are replaced, the preview shows Won — and Lost —.

## Create the database

1. Deploy this repo on Vercel’s Hobby plan.
2. In that project, add **Upstash Redis** from the Marketplace. Keep the free database.
3. Leave the credit card off the Upstash account. Adding one moves that database onto pay-as-you-go, and the free command allowance stops applying.

The free plan allows one database. Local, Preview, and Production share it. The prefix below keeps their scores apart.

## Fill in the values

On the Upstash database page, copy the **REST URL** and the **REST token**.

Edit `.env.local` in this folder. It is gitignored.

```
UPSTASH_REDIS_REST_URL=https://YOUR-DATABASE.upstash.io
UPSTASH_REDIS_REST_TOKEN=YOUR_UPSTASH_REST_TOKEN
CHESS_SCORE_PREFIX=dev
```

`CHESS_SCORE_PREFIX=dev` stores local games under `dev:chess:wins` and `dev:chess:losses`. Restart the dev server after saving the file.

On Vercel, open the project’s **Settings → Environment Variables**. If the Marketplace already added the two Upstash names, keep them. Set the prefix yourself.

| Name | Production | Preview |
| --- | --- | --- |
| `UPSTASH_REDIS_REST_URL` | the REST URL | the same URL |
| `UPSTASH_REDIS_REST_TOKEN` | the REST token | the same token |
| `CHESS_SCORE_PREFIX` | leave unset | `preview` |

An unset prefix uses `chess:wins` and `chess:losses`. That is the public score. Preview games use `preview:chess:wins` and `preview:chess:losses`. Redeploy after saving the variables.

## What the site calls

`GET /api/chess` returns `{ wins, losses }`.

`POST /api/chess` with `{ "result": "win" }` or `{ "result": "loss" }` adds one, then returns the new totals. The chess preview sends this once, when the game first reaches checkmate.

## Trophy counts

The same database and the same prefix store how many people have earned each trophy. A key looks like `trophy:konamiTrophy`, or `dev:trophy:konamiTrophy` while `CHESS_SCORE_PREFIX=dev`.

`GET /api/trophies` returns the nine counts. The trophies page reads them when it opens. Earning a trophy sends that id once. This browser remembers what it already sent, in `xmb-trophy-reported`, so removing trophies and earning them again does not add another.

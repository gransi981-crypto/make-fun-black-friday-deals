[![Black Friday deal finder bounty](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![Entry rank](https://make.fun/badge/black-friday-deal-finder-01/gransi981-crypto/make-fun-black-friday-deals/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![Entry reward](https://make.fun/badge/black-friday-deal-finder-01/gransi981-crypto/make-fun-black-friday-deals/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01)

# DealBeacon — Black Friday 2026, checked for real

A static deal finder for Black Friday / Cyber Monday 2026, built for the
[make.fun bounty “Build the best real Black Friday deal finder”](https://make.fun/bounty/black-friday-deal-finder-01).

**26 verified deals** across Amazon, Best Buy, Walmart and Target — **15 at a
new all-time low**, **$4,831** in total savings if you bought one of each.

## What makes it different

Every deal on the site was checked against the store or a named deals source
on **27 November 2026**, and the site says so on every card:

- **Real prices only.** A deal whose price is an earlier sale's is stale, so
  each card names its evidence (e.g. “Lowest price in 3 years, per
  DansDeals”, “90-day median about $600 (Keepa)”).
- **An honest verdict.** `NEW LOW` means the lowest price ever recorded.
  `STRONG DEAL` means a big genuine cut. `WORTH IT` means a real discount,
  but a modest one — the Nintendo Switch 2 bundle is 9% off, and the card
  says so instead of dressing it up.
- **Honest links.** Where a deals source published the exact listing, the
  link goes straight to it. Where it didn’t, the link opens the store’s own
  search for that exact model — and the card says so, rather than guessing a
  product URL.
- **Useful to a shopper.** Search, filters by category / store / discount /
  verdict, sorting by % off, money saved or price, a detail page per deal,
  and the same product compared across stores (AirPods Pro 3: Amazon $149,
  Target $149.99, Walmart $149).

## Run it

No build step, no network. Serve `app/` with any static server, or just open
`app/index.html`:

```sh
node serve.ts  # serves app/ on http://localhost:8091
```

`main.ts` (Node 22, standard library only) hands the site in: it copies
`app/` and `screenshots/` to the output directory and writes
`dossier.json` with the kit’s `vendor/makefun-frontend.ts`.

## Layout

- `app/index.html` — page shell, controls, method note
- `app/style.css` — the whole look (no web fonts, no external assets)
- `app/deals.js` — the 26 verified deals, with evidence and check time
- `app/app.js` — search, filters, sorting, hash routes, cross-store compare
- `main.ts` — the hand-in program
- `screenshots/` — real renders of the running site (desktop list, deal
  detail, phone list, new-lows filter)

## License

MIT — see [LICENSE](LICENSE).

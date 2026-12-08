# PLAYSIG Experiment Workshop

Eight team journeys for practicing hypothesis formation, experiment design, implementation QA, and result review with Statsig. The storefront, products, accounts, and bookings are workshop examples. Bookings and browser QA state are saved in localStorage.

## Run locally

```bash
npm ci
npm run dev
```

Open `http://127.0.0.1:5173/`. Team links use `#/team/A` through `#/team/H`.

## Workshop clues

Each team's **상황·단서** screen shows a 56-day synthetic baseline: daily visitor volume, a four-step funnel, and next-step entry rates for users who did or did not perform two observed actions. The charts are generated from `data/historical-baseline/daily-summary.csv`. They are examples for forming hypotheses, not experiment results or proof of causation.

The **지표 안내** screen names the Statsig metrics for scorecards and power analysis. Participants make experiment decisions in Statsig. The site sends workshop events through the public Statsig client SDK key when configured; it does not contain a server secret.

## Deploy

Push to `main` in `meteora09/playsig-experiment-workshop`. GitHub Actions builds and publishes the site to GitHub Pages. The workflow uses a public Statsig client key in the build environment. Server credentials, internal facilitator notes, and raw bulk event files are excluded from Git.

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

## Ready-to-run experiments

The eight Statsig experiments `playsig_workshop_team_a` through `playsig_workshop_team_h` are already wired to the four-step workshop journeys. Each has a Control and Treatment group with the `experience` parameter set to `control` or `treatment`. The changed screen is rendered only after its Statsig evaluation completes; reading the experiment on that screen records exposure. The app also emits the exact `playsig_<team>_step_<number>_<step>` events used by each scorecard. Manual Control/Treatment previews are for QA and do not send workshop events or experiment exposures.

For the published Pages build, use the `development` Statsig environment. Participants can test the prepared screens now; the workshop owner can launch an experiment in Statsig when ready. If changing environments, update the Pages build configuration as well.

Signed-in accounts use their account ID for experiment evaluation and events. Logged-out workshop visitors use the User ID entered on the QA screen. Login, signup with automatic login, logout, and cross-tab changes switch the active Statsig user. Mock login sessions expire after eight hours and are rechecked on tab focus, visibility changes, and every 30 seconds. Open tabs share the same session through localStorage.

To compare variants without adding Statsig exposures, choose **Control 강제 미리보기** on the QA screen before opening the journey. The small three-dot button beside the team name then switches the current screen between Control and Treatment without restarting its steps. These manual QA views do not send workshop events to Statsig. An automatic journey that was already opened may have recorded its initial experiment exposure before switching to QA mode.

## Deploy

Push to `main` in `meteora09/playsig-experiment-workshop`. GitHub Actions builds and publishes the site to GitHub Pages. The workflow uses a public Statsig client key in the build environment. Server credentials, internal facilitator notes, and raw bulk event files are excluded from Git.

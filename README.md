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

The **진행 점검** screen has seven-day synthetic charts for cumulative assignment, group balance, daily exposure, users who saw both variants, and the team's primary metric. Teams D, F, G, and H also have a downstream or segment chart. The case interpretation is behind a hint disclosure. On **결과 분석**, participants choose a decision and can write their reasoning; both are saved per team in localStorage. The example interpretation becomes available only after a choice. These workshop charts are not live Statsig results.

The **지표 안내** screen names the Statsig metrics for scorecards and power analysis. Participants make experiment decisions in Statsig. The site sends workshop events through the public Statsig client SDK key when configured; it does not contain a server secret.

## Ready-to-run experiments

The eight Statsig experiments `playsig_workshop_team_a` through `playsig_workshop_team_h` are wired to the normal PLAYSIG storefront. Each has a Control and Treatment group with the `experience` parameter set to `control` or `treatment`. The experiment is evaluated on its actual focus screen, and the site emits the exact `playsig_<team>_step_<number>_<step>` events used by each scorecard as the user continues through the storefront. Selecting a team in the workshop limits experiment evaluation and funnel events to that team's area.

| Team | Actual focus screen | Treatment |
| --- | --- | --- |
| A | Home | Hotel and ticket shortcuts |
| B | Hotel region selection | Popular region shortcuts |
| C | Hotel results | Price and rating sort shortcuts |
| D | Hotel room comparison | Cancellation terms prompt |
| E | Ticket home | Genre shortcuts |
| F | Ticket genre results | Ranking and discount shortcuts |
| G | Coupon detail | Coupon use steps |
| H | Final booking review | Booking summary prompt |

The published Pages build sends Statsig events in the `production` environment. The eight team experiments still need to be started in Statsig before they can assign production visitors. A separate smoke experiment is evaluated only on the home page when the URL contains `?smoke=1`; use `?smoke=1&smoke_user=playsig-smoke-001` to test a synthetic User ID. The local `.env.local` may use `development` for rehearsal.

Signed-in accounts use their account ID for experiment evaluation and events. Logged-out visitors use a stable browser guest ID, or the optional User ID entered on the workshop QA screen. Login, signup with automatic login, logout, and cross-tab changes switch the active Statsig user. Mock login sessions expire after eight hours and are rechecked on tab focus, visibility changes, and every 30 seconds. Open tabs share the same session through localStorage.

To compare variants without adding Statsig exposures, choose **Control 강제 미리보기** on the workshop QA screen before opening the storefront. The small three-dot button at the bottom right of each focus screen switches between Control and Treatment. Manual QA records local debug steps, but does not send them or experiment exposures to Statsig. An automatically assigned focus screen may already have recorded its exposure before switching to QA mode.

## Deploy

Push to `main` in `meteora09/playsig-experiment-workshop`. GitHub Actions builds and publishes the site to GitHub Pages. The workflow uses a public Statsig client key in the build environment. Server credentials, internal facilitator notes, and raw bulk event files are excluded from Git.

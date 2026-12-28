# Playwright CI demo

E2E tests for [saucedemo.com](https://www.saucedemo.com) with Playwright and GitHub Actions.

## What runs in CI
- **Pull requests:** fast `@smoke` tests only
- **Push to main / manual run:** full suite
- **Nightly (02:00 UTC):** full suite
- Password is taken from the `SAUCE_PASSWORD` repository secret
- HTML report is uploaded as a build artifact

## Run locally
    npm ci
    npx playwright install chromium
    npx playwright test --project=chromium
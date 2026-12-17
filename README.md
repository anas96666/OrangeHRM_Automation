# OrangeHRM Cypress Automation

End-to-end UI test automation for the [OrangeHRM Open Source Demo](https://opensource-demo.orangehrmlive.com/). The project uses Cypress to exercise common HR and administration workflows through a real browser.

> This is a learning/portfolio automation project that runs against a shared public demo environment. Its data and UI can change, so a previously passing test may need locator or test-data updates.

## What is covered

The test suites demonstrate the following workflows:

- Sign in to OrangeHRM with the demo administrator account.
- Create and remove an Admin user.
- Create and remove a job title, including a file upload.
- Edit personal information and upload a profile image.
- Sign out of the application.

The project also demonstrates Cypress hooks (`before`, `beforeEach`, and `after`), assertions, file upload, reusable custom commands, and both single-flow and sprint-style test organization.

## Tech stack

| Tool | Purpose |
| --- | --- |
| [Node.js](https://nodejs.org/) | Runtime and package management |
| [Cypress 15.21.2](https://www.cypress.io/) | Browser automation and assertions |
| [cypress-mochawesome-reporter 5.0.0](https://www.npmjs.com/package/cypress-mochawesome-reporter) | HTML test reports |

## Prerequisites

- Node.js 18+ (an active LTS release is recommended)
- npm
- Internet access to `https://opensource-demo.orangehrmlive.com`

The project is configured for the public demo credentials currently used by the tests:

```text
Username: admin
Password: admin123
```

These credentials are test-demo credentials, not a recommended way to store secrets for a real project. Use environment variables or Cypress configuration for private environments.

## Getting started

Clone the repository and install the locked dependencies:

```bash
git clone <repository-url>
cd OrangeHRM
npm ci
```

If you are developing locally and do not need a lockfile-perfect install, `npm install` also works.

## Running the tests

Open Cypress interactively and select a spec:

```bash
npx cypress open
```

Run a specific workflow suite in headless mode:

```bash
npx cypress run --spec "cypress/e2e/OrangeHRMAgile.cy.js"
```

Run the all-in-one waterfall workflow:

```bash
npx cypress run --spec "cypress/e2e/OrangeHRMWaterfall.cy.js"
```

Run all discovered specs:

```bash
npx cypress run
```

## Important test-running notes

- Several files under `cypress/e2e/UserStories/` intentionally contain `it.only(...)`. Cypress will run focused tests when they are present. Remove `.only` before attempting a full suite run or CI run.
- The User Stories files represent individual steps and some depend on an already authenticated session. For the complete ordered workflow, start with `OrangeHRMAgile.cy.js` or `OrangeHRMWaterfall.cy.js`.
- `testIsolation` is set to `false` in `cypress.config.js`. This preserves browser state between tests in a spec, which lets the sprint workflow continue from login through logout.
- Tests add and delete data in the public OrangeHRM demo. Avoid running the same fixed test names concurrently, because the shared demo data can conflict.

## Project structure

```text
.
├── cypress.config.js                 # Cypress, video, reporter, and test-isolation settings
├── cypress/
│   ├── e2e/
│   │   ├── OrangeHRMAgile.cy.js       # Sprint-style end-to-end workflow
│   │   ├── OrangeHRMWaterfall.cy.js   # Single end-to-end workflow
│   │   ├── BeforeAfter*.cy.js         # Hook examples
│   │   ├── If.cy.js                   # Conditional-logic example
│   │   └── UserStories/               # Individual user-story specs
│   ├── fixtures/
│   │   └── image.png                  # File used in upload scenarios
│   ├── support/
│   │   ├── commands.js                # Custom Cypress commands
│   │   └── e2e.js                     # Global support and reporter registration
│   ├── reports/html/                  # Generated Mochawesome HTML report
│   ├── screenshots/                   # Screenshots captured on failures
│   └── videos/                        # Cypress run videos
├── package.json
└── package-lock.json
```

## Custom commands

The reusable commands are defined in [`cypress/support/commands.js`](cypress/support/commands.js):

| Command | Description |
| --- | --- |
| `cy.login()` | Opens the OrangeHRM login page and signs in with the demo admin account. |
| `cy.logout()` | Opens the user menu and signs out. |
| `cy.AssertionDelete(item)` | Confirms an item appears in a table, selects its row, and deletes it through the confirmation modal. |

## Test artifacts

The Cypress configuration enables video recording and registers Mochawesome. After a run, review generated artifacts in:

- `cypress/videos/` for run recordings
- `cypress/screenshots/` for failure screenshots
- `cypress/reports/html/index.html` for the HTML report

You can open the latest report directly in a browser from [`cypress/reports/html/index.html`](cypress/reports/html/index.html).

## Configuration

[`cypress.config.js`](cypress.config.js) currently enables:

- `video: true` to record test runs
- `cypress-mochawesome-reporter` as the reporter
- `testIsolation: false` so consecutive sprint tests can share the same signed-in browser session

The target URL is currently used directly inside `cy.login()` and some specs. If the target environment changes, update [`cypress/support/commands.js`](cypress/support/commands.js) and the affected direct `cy.visit()` calls.

## Troubleshooting

| Issue | What to check |
| --- | --- |
| Login fails | Confirm the public demo is available and its demo credentials have not changed. |
| A selector no longer matches | The OrangeHRM demo UI may have changed; update the affected selector. |
| A duplicate-name error occurs | The shared demo may already contain a fixed test record. Use unique test data or delete the existing record. |
| Only one test runs | Search for `it.only` and remove it when you want the entire suite. |
| A dependent user-story spec fails | Run the complete Agile or Waterfall workflow, or add setup/login to that individual spec. |

## Notes for future improvements

- Replace hard-coded credentials and test data with Cypress environment variables and generated unique values.
- Prefer stable `data-*` selectors over positional CSS selectors such as `:nth-child(...)`.
- Replace fixed `cy.wait()` calls with route aliases or state-based assertions.
- Add npm scripts for common commands, such as `cy:open` and `cy:run`.
- Add CI execution after focused tests have been removed and test data is isolated.

## License

No license has been specified for this repository. Add a license file before distributing or reusing the project outside its intended educational context.

# Invoice Desk benchmark fixture

Small existing invoice dashboard. Node.js 18+; no dependencies or network calls. Fictional data only.

- `npm test` runs the baseline tests.
- `npm start -- 4173` serves the app on localhost. Use a different port if necessary.
- `invoices.js` holds fixed demo data and the simulated current date.
- `app.js`, `index.html` and `style.css` implement the interface.
- `totals.js` implements the outstanding-balance calculation.
- `test/` holds Node's built-in tests.

The exercise is supplied separately. This fixture contains no credentials or remote configuration. The included workflow can run tests if you choose to publish an isolated sandbox to GitHub.

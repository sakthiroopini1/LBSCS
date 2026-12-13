Always use playwright-cli in the terminal to inspect pages, and use find or --depth=3 instead of reading full page snapshots.

Save screen locators in pages/<module>/, test scripts in tests/<module>/, test data in test-data/<module>/, and shared helpers in utils/.

Use simple, readable locators like getByRole, getByLabel, and getByText.

Always run tests using npx playwright test --reporter=list so terminal logs stay short.

For Playwright test need to ask if I want to run it manually. If so I will complete working on it manually and tell you it is completed. 

Close playwright-cli sessions when finished.

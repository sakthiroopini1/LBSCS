Always use playwright-cli in the terminal (or existing extraction scripts) as the primary tool to inspect and extract pages, and use `find` or `--depth=3` instead of reading full page snapshots.

Screen Extraction & Accuracy (Playwright + Chrome DevTools MCP):
- Use **Chrome DevTools MCP** selectively—not on every screen—when Playwright extraction misses elements, hits ambiguity, or fails/times out:
  - Portals, popovers, or modals rendered outside `<main>` (inspect with `take_snapshot` or `evaluate_script`).
  - Dynamic/dependent fields, computed visibility/disabled states (`get_css_styles`), or runtime DOM state (`evaluate_script`).
  - Hanging actions or failed submissions (inspect `list_console_messages` / network/runtime behavior).
- Keep token usage low when using MCPs: pass `filePath` for large snapshots/screenshots, set `includeSnapshot: false` on `click`/`fill` when intermediate state isn't needed, and use `evaluate_script` to return targeted JSON rather than full-page trees.

Save screen locators in pages/<module>/, test scripts in tests/<module>/, test data in test-data/<module>/, and shared helpers in utils/.

Use simple, readable locators like getByRole, getByLabel, and getByText.

Always run tests using npx playwright test --reporter=list so terminal logs stay short.

For Playwright test need to ask if I want to run it manually. If so I will complete working on it manually and tell you it is completed. 

Close playwright-cli sessions when finished.

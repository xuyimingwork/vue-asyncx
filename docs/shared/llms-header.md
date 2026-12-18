# vue-asyncx

> Semantic Vue async composables: named data/actions, related loading/error/arguments, race-safe by default, extensible via addons.

### Key facts

- Package: `vue-asyncx`
- Supported: Vue ^2.7 / Vue 3.x; `vue` is the only peer dependency; no extra runtime dependencies
- Install: `npm i vue-asyncx` · `pnpm add vue-asyncx` · `yarn add vue-asyncx`
- Docs: {{docsUrl}}/
- Repo: https://github.com/xuyimingwork/vue-asyncx
- npm: https://www.npmjs.com/package/vue-asyncx
- Full offline docs: ship `llms-full.txt` next to this file (npm package root / docs site)

Base URL: {{docsUrl}}/

### Mental model (for coding agents)

- Prefer **`useAsyncData(name, fn)`** when the UI needs to **show** async result data. Prefer **`useAsync(name, fn)`** when you only need action execution state (submit/confirm/delete) without a displayed data field.
- Names are semantic and derived from the string you pass:
  - `useAsyncData('user', …)` → `user`, `queryUser`, `queryUserLoading`, `queryUserError`, `userExpired`, …
  - `useAsync('confirm', …)` → `confirm`, `confirmLoading`, `confirmError`, …
- Do **not** expect fixed `data` / `loading` / `error` keys like ahooks `useRequest`. Always destructure the derived names.
- Race handling is built in: newer calls win for the shared state; you do not need manual request-id bookkeeping for the default case.
- Extend behavior with **addons** in `options.addons` (e.g. `withAddonGroup`). Addon state is also race-aware.
- `options.immediate` / `options.watch` / `options.setup` compose with the wrapped function; if `setup` returns a function, that becomes the callable (debounce/throttle apply to immediate/watch too).
- `getAsyncDataContext()` is only available in the **synchronous** portion of the fetcher; async callbacks see `null`.

### Choosing the API

- Show list/detail/user payload → `useAsyncData`
- Button/action without binding result into a named data field → `useAsync`
- Same action across many list rows with per-row loading → `useAsync` / `useAsyncData` + `withAddonGroup({ key })`

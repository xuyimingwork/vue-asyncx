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
- The `name` argument **must be a lowerCamelCase valid JS identifier** — never pass a URL, path, kebab-case, snake_case, or leading-uppercase name. Derivation is literal: data = `name`; query fn = `query` + `upperFirst(name)`; query state = that fn name + `Loading` / `Error` / `Arguments` / `ArgumentFirst`; expired = `name` + `Expired`. Only the first letter's case is adjusted; the rest is kept verbatim, so `'userList'` → `userList`, `queryUserList`, `queryUserListLoading`, `queryUserListError`, `userListExpired`.
- Do **not** expect fixed `data` / `loading` / `error` keys like ahooks `useRequest`. Always destructure the derived names.
- Race handling is built in: newer calls win for the shared state; you do not need manual request-id bookkeeping for the default case.
- Extend behavior with **addons** in `options.addons` (e.g. `withAddonGroup`). Addon state is also race-aware.
- `{name}Group` is a `ComputedRef` map of per-key state: templates auto-unwrap it (`confirmGroup[id]?.loading`), while JS/TS code must use `.value` (`confirmGroup.value[id]?.loading`). Each `{name}Group.value[id]` is `undefined` until that key is first called and its inner fields are plain values (not Refs).
- `useAsync` / `useAsyncData` return the original result or Promise as-is and **do not swallow rejections**: a failed async call still rejects the returned Promise (use `try/catch` or `.catch()` if you need to handle it), and a sync throw propagates synchronously. `{name}Error` is only a reactive record of the latest error.
- `options.immediate` / `options.watch` / `options.setup` compose with the wrapped function; if `setup` returns a function, that becomes the callable (debounce/throttle apply to immediate/watch too). By default, `watch` and `immediate` invoke the callable with **no arguments** — the watcher's `newValue` is not forwarded; read reactive values via closure or use `watchOptions.handlerCreator` to forward arguments explicitly.
- `getAsyncDataContext()` only works in the **synchronous** prelude of a `useAsyncData` fetcher. Its return type is `{ getData, updateData } | null`: it returns `null` after `await`, in async callbacks, inside `useAsync`, and outside a fetcher (it does not throw). Guard or assert non-null before destructuring in strict TS.

### Choosing the API

- Show list/detail/user payload → `useAsyncData`
- Button/action without binding result into a named data field → `useAsync`
- Same action across many list rows with per-row loading → `useAsync` / `useAsyncData` + `withAddonGroup({ key })`

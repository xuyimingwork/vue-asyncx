### Pitfalls (do NOT generate)

One-line rules for coding agents. Full ❌/✅ examples live in `llms-full.txt` (same section).

- **Wrong hook for data display**: use `useAsyncData` when binding a named result (`user`); do not use `useAsync` and manually stash the promise result into a separate `ref`.
- **Expecting `data` / `loading` keys**: always use derived names (`queryUser`, `queryUserLoading`, `confirmLoading`, …).
- **Invalid `name` shape**: pass a lowerCamelCase JS identifier (`'userList'`, `'confirm'`), never a URL path, `'user-list'`, `'user_info'`, or capitalized name like `'User'`; derivation only changes the first letter's case (`queryUserList`, `queryUserListLoading`). Reserved words like `'query'` / `'loading'` are not validated.
- **Ignoring races**: do not add ad-hoc “latest request id” unless you have a special case; defaults are race-safe.
- **Group access without optional chaining**: `confirmGroup[id]` may be `undefined` until first call — use `confirmGroup[id]?.loading`.
- **Using `{name}Group` without `.value` in script**: it is a `ComputedRef` map. In templates use `confirmGroup[id]?.loading`; in JS/TS use `confirmGroup.value[id]?.loading` (inner fields are plain values, not Refs).
- **Misusing `scope`**: `withAddonGroup` `key` separates parallel calls; `scope` only defines when the whole group map is cleared — skip `scope` unless keys grow without bound.
- **`getAsyncDataContext` after `await` or outside `useAsyncData`**: call it only in the sync prelude of the `useAsyncData` fetcher; after `await`, in async callbacks, in `useAsync`, or outside it returns `null` (does not throw) — guard or assert non-null before destructuring in strict TS.
- **Expecting `useAsync` to swallow errors**: failures still reject the returned Promise (and sync throws propagate synchronously); `{name}Error` only records the error — use `try/catch` or `.catch()` if you need to handle it.
- **Assuming `watch` forwards `newValue`**: default `watch` / `immediate` call the wrapped fn with no arguments; read reactive values from closure or use `watchOptions.handlerCreator` to call `fn(newValue)` explicitly.
- **`setup` return value**: if `setup` returns a function, that becomes the public callable (affects `immediate` / `watch`).

### Pitfalls (do NOT generate)

One-line rules for coding agents. Full ❌/✅ examples live in `llms-full.txt` (same section).

- **Wrong hook for data display**: use `useAsyncData` when binding a named result (`user`); do not use `useAsync` and manually stash the promise result into a separate `ref`.
- **Expecting `data` / `loading` keys**: always use derived names (`queryUser`, `queryUserLoading`, `confirmLoading`, …).
- **Ignoring races**: do not add ad-hoc “latest request id” unless you have a special case; defaults are race-safe.
- **Group access without optional chaining**: `confirmGroup[id]` may be `undefined` until first call — use `confirmGroup[id]?.loading`.
- **Misusing `scope`**: `withAddonGroup` `key` separates parallel calls; `scope` only defines when the whole group map is cleared — skip `scope` unless keys grow without bound.
- **`getAsyncDataContext` after `await`**: call it only in the sync prelude of the fetcher; after `await` it is `null`.
- **`setup` return value**: if `setup` returns a function, that becomes the public callable (affects `immediate` / `watch`).

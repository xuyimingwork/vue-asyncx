### Pitfalls (do NOT generate)

#### Wrong hook for displayed data

❌ Stash `useAsync` results into a hand-rolled `ref` for the template.

✅ `useAsyncData('user', getUserApi)` and bind `user` / `queryUserLoading`.

#### Fixed `data` / `loading` names

❌ `const { data, loading } = useAsyncData(...)`

✅ `const { user, queryUser, queryUserLoading } = useAsyncData('user', ...)`

#### Group map access

❌ `confirmGroup[item.id].loading`

✅ `confirmGroup[item.id]?.loading`

#### `getAsyncDataContext` timing

❌ `await something(); getAsyncDataContext()`

✅ Call `getAsyncDataContext()` in the synchronous start of the fetcher, then `await`.

#### Addon group memory

❌ Reach for `scope` on every list button.

✅ Use `key` alone for typical list actions; add `scope` only for long-lived maps whose keys accumulate (e.g. infinite scroll in a never-unmounted host).

### Pitfalls (do NOT generate)

#### Wrong hook for displayed data

❌ Stash `useAsync` results into a hand-rolled `ref` for the template.

✅ `useAsyncData('user', getUserApi)` and bind `user` / `queryUserLoading`.

#### Fixed `data` / `loading` names

❌ `const { data, loading } = useAsyncData(...)`

✅ `const { user, queryUser, queryUserLoading } = useAsyncData('user', ...)`

#### Invalid `name` shape

❌ `useAsyncData('user-list', fetchUser)` or `useAsyncData('/api/user', fetchUser)` or `useAsyncData('User', fetchUser)`

✅ Pass a lowerCamelCase JS identifier: `useAsyncData('userList', fetchUser)` → `userList`, `queryUserList`, `queryUserListLoading`, `userListExpired`. Only the first letter's case is adjusted; the rest is kept verbatim (`'user_info'` would produce `queryUser_info`).

#### Ignoring races

❌ Add a manual “latest request id” guard to every fetcher.

✅ Rely on built-in race handling; only add manual bookkeeping for a special case that the composable cannot see.

#### Group map access

❌ `confirmGroup[item.id].loading`

✅ `confirmGroup[item.id]?.loading`

#### Using `{name}Group` without `.value` in script

❌ `confirmGroup[item.id]?.loading` inside `<script setup>` / JS / TS

✅ `confirmGroup.value[item.id]?.loading` in `<script setup>` / JS / TS; `{name}Group` is a `ComputedRef` map. Templates auto-unwrap the top-level ref, so there use `confirmGroup[item.id]?.loading`. Inner fields (`loading`, `error`, `data`, …) are plain values, not Refs.

#### `getAsyncDataContext` timing and nullability

❌ `await something(); getAsyncDataContext()`

❌ `const { getData, updateData } = getAsyncDataContext()` in strict TS

✅ Call it in the synchronous start of a `useAsyncData` fetcher and assert non-null (in the sync prelude the context is always present):

```ts
const { getData, updateData } = getAsyncDataContext()!
```

It returns `null` (not an error) after `await`, in async callbacks, inside `useAsync`, and outside a fetcher.

#### Expecting `useAsync` to swallow errors

❌ `confirm()` and assume `confirmError` is enough to avoid an unhandled rejection.

✅ The returned Promise still rejects on failure (and sync throws still throw synchronously). Use `try/catch` or `.catch()` when you need to handle it; `{name}Error` only records the latest error.

#### Assuming `watch` forwards `newValue`

❌ `useAsync('init', (id) => api.init(id), { watch: () => props.id })` and expect `id` to receive the new value.

✅ Default `watch` / `immediate` calls invoke the wrapped fn with no arguments. Read `props.id` via closure, or forward explicitly with `watchOptions.handlerCreator(fn) { return (newId) => fn(newId) }`.

#### `setup` return value

❌ Expect `immediate` / `watch` to call the original function when `setup` returns a wrapper.

✅ If `setup` returns a function, that function becomes the public callable, so `immediate` / `watch` calls go through it (e.g. `debounce`).

#### Addon group memory

❌ Reach for `scope` on every list button.

✅ Use `key` alone for typical list actions; add `scope` only for long-lived maps whose keys accumulate (e.g. infinite scroll in a never-unmounted host).

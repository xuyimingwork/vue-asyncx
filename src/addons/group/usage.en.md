# withAddonGroup

`withAddonGroup` lets **one async function** be grouped as needed, with independent state per group and support for concurrent calls.

![]({{asset:demo-addon-group.gif}})

Typical scenarios include:

- Each item in a list has actions such as “confirm / delete / submit”
- Multiple items trigger the same API at the same time, but each needs **its own loading / error / data**
- The operation is semantically “the same”, but the UI has “multiple parallel instances”

## Basic usage

```ts
const { 
  confirm, 
  confirmGroup 
} = useAsync('confirm', confirmApi, {
  addons: [
    withAddonGroup({
      key: (args) => args[0], // use the first argument as the group key
    }),
  ],
})
```

Use it in a template:

```vue
<template>
  <div v-for="item in items" :key="item.id">
    <button
      :loading="confirmGroup[item.id]?.loading"
      @click="confirm(item.id)"
    >
      {{ confirmGroup[item.id]?.loading ? 'Confirming...' : 'Confirm' }}
    </button>
  </div>
</template>
```

👉 Each `item.id` is automatically linked to an independent `confirmGroup[item.id]`. You don't need to wrap async logic for every item, or manually manage a state map.

## Data structure

`{name}Group` is a `ComputedRef` holding a reactive map of data **grouped by key** — it is not a plain `reactive({})` object:

```ts
confirmGroup[item.id]       // in <template>: top-level ComputedRef is auto-unwrapped
confirmGroup.value[item.id] // in <script setup> / JS / TS: .value is required
```

- In templates, Vue auto-unwraps the top-level `ComputedRef`: use `confirmGroup[item.id]?.loading` (do **not** write `.value` in templates).
- In `<script setup>` / JS / TS, use `confirmGroup.value[item.id]?.loading`.
- Fields inside `{name}Group[key]` (`loading`, `error`, `data`, …) are plain values, not Refs — do not use `.value` on them.

Each `{name}Group.value[key]` always includes the following fields:

```ts
type GroupType<M extends (...args: any[]) => any> = {
  loading: boolean
  error: any
  arguments: Parameters<M> | undefined
  argumentFirst: Parameters<M>['0'] | undefined
  data: Awaited<ReturnType<M>> | undefined
  dataExpired: boolean
}
```

### Notes

`{name}Group[key]` is created on demand. If a key has never been called, `{name}Group.value[key]` is `undefined`, so access it with optional chaining `?.`.

```ts
// ✅ correct (template)
confirmGroup[item.id]?.loading

// ✅ correct (<script setup> / JS / TS)
confirmGroup.value[item.id]?.loading

// ❌ incorrect (the key may not exist yet)
confirmGroup[item.id].loading
confirmGroup.value[item.id].loading
```

> Forcing TypeScript to treat `{name}Group` as containing every `key` is difficult and would make types diverge from the implementation, so always access via optional chaining (and use `.value` outside templates).

## Addon features

### 1. Auto-create and sync

- When the async function is called, the corresponding `{name}Group[key]` is created automatically
- Request state for that group (loading / error / data) is synced to `{name}Group[key]` automatically

### 2. Built-in race-condition handling

- Race-condition logic is the same as when grouping is not used
- No extra configuration is needed to avoid race conditions

## Advanced: memory cleanup

⚠️ **Most scenarios do not need to worry about memory**

Component unmount automatically cleans up all related state. Only consider this when:

- Async state lives in a **global or long-lived component**, and group keys keep growing (for example a **long-lived** paginated or infinite-scroll page)
- You are building a base component that can handle cleanup centrally, such as a paginated list component
- You want to **actively clear old groups** on “context switches”

In those cases, as the number of `key`s grows, `{name}Group` grows with it.

### Pagination

```ts
const page = ref(1)

const { queryItem, itemGroup } = useAsyncData(
  'item',
  getItemApi,
  {
    addons: [
      withAddonGroup({
        key: (args) => args[0],   // itemId
        scope: () => page.value, // current page as scope
      }),
    ],
  }
)
```

When `page` changes:

- All `{name}Group[key]` entries under the previous page are cleaned up automatically

> `scope` is not used to distinguish requests; it defines when these groups become invalid as a whole.

### Manual cleanup

```ts
const {
  confirm,
  confirmGroup,
  clearConfirmGroup,
} = useAsync(
  'confirm',
  confirmApi,
  {
    addons: [withAddonGroup({ key: (args) => args[0] })],
  }
)
```

```ts
// clear a specific key
clearConfirmGroup('item1')

// clear the entire group
clearConfirmGroup()
```

> If you clear while a request is still in flight, the result is discarded automatically when it finishes.

### Mental model

For memory cleanup, remember these two lines:

- **key**: distinguishes *parallel calls*
- **scope**: defines *the lifecycle of those calls*

If you are unsure whether you need it, don't use it. **Using only `key` already covers 90% of cases.**

## Misc

- Inspired by: [useRequest parallel requests](https://zhuanlan.zhihu.com/p/106796295)

<div align="center">

# Vue Asyncx

**English** | [简体中文](./README.md)

**Semantic async composables for Vue**

No duplication, semantically named, race-condition-safe by default, freely extensible

[![npm](https://img.shields.io/npm/v/vue-asyncx)](https://www.npmjs.com/package/vue-asyncx)
[![npm downloads](https://img.shields.io/npm/dm/vue-asyncx)](https://www.npmjs.com/package/vue-asyncx)
[![Test Status](https://github.com/xuyimingwork/vue-asyncx/actions/workflows/test.yml/badge.svg)](https://github.com/xuyimingwork/vue-asyncx/actions/workflows/test.yml)
[![codecov](https://codecov.io/gh/xuyimingwork/vue-asyncx/graph/badge.svg)](https://codecov.io/gh/xuyimingwork/vue-asyncx)

📚 [Docs](https://vue-asyncx.js.org/) · 🎮 [Playground](https://www.typescriptlang.org/play/?ts=5.9.3#code/PQKhCgAIUg3BXApgWgIYGcCeA7AxgD0kH95QCldAuT0Gj5QCH-A5uUADvQVWVAGJUFhNQIXNBIf6hgBVMAHRAGVcAJwCW-AC6QACgBtUmAOaiA9vGwATQFj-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) · 🤖 [llms.txt](https://vue-asyncx.js.org/llms.txt)

[![DeepWiki](https://deepwiki.com/badge.svg)](https://deepwiki.com/xuyimingwork/vue-asyncx)
[![zread](https://img.shields.io/badge/Ask_Zread-_.svg?style=flat&color=00b0aa&labelColor=000000&logo=data%3Aimage%2Fsvg%2Bxml%3Bbase64%2CPHN2ZyB3aWR0aD0iMTYiIGhlaWdodD0iMTYiIHZpZXdCb3g9IjAgMCAxNiAxNiIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTQuOTYxNTYgMS42MDAxSDIuMjQxNTZDMS44ODgxIDEuNjAwMSAxLjYwMTU2IDEuODg2NjQgMS42MDE1NiAyLjI0MDFWNC45NjAxQzEuNjAxNTYgNS4zMTM1NiAxLjg4ODEgNS42MDAxIDIuMjQxNTYgNS42MDAxSDQuOTYxNTZDNS4zMTUwMiA1LjYwMDEgNS42MDE1NiA1LjMxMzU2IDUuNjAxNTYgNC45NjAxVjIuMjQwMUM1LjYwMTU2IDEuODg2NjQgNS4zMTUwMiAxLjYwMDEgNC45NjE1NiAxLjYwMDFaIiBmaWxsPSIjZmZmIi8%2BCjxwYXRoIGQ9Ik00Ljk2MTU2IDEwLjM5OTlIMi4yNDE1NkMxLjg4ODEgMTAuMzk5OSAxLjYwMTU2IDEwLjY4NjQgMS42MDE1NiAxMS4wMzk5VjEzLjc1OTlDMS42MDE1NiAxNC4xMTM0IDEuODg4MSAxNC4zOTk5IDIuMjQxNTYgMTQuMzk5OUg0Ljk2MTU2QzUuMzE1MDIgMTQuMzk5OSA1LjYwMTU2IDE0LjExMzQgNS42MDE1NiAxMy43NTk5VjExLjAzOTlDNS42MDE1NiAxMC42ODY0IDUuMzE1MDIgMTAuMzk5OSA0Ljk2MTU2IDEwLjM5OTlaIiBmaWxsPSIjZmZmIi8%2BCjxwYXRoIGQ9Ik0xMy43NTg0IDEuNjAwMUgxMS4wMzg0QzEwLjY4NSAxLjYwMDEgMTAuMzk4NCAxLjg4NjY0IDEwLjM5ODQgMi4yNDAxVjQuOTYwMUMxMC4zOTg0IDUuMzEzNTYgMTAuNjg1IDUuNjAwMSAxMS4wMzg0IDUuNjAwMUgxMy43NTg0QzE0LjExMTkgNS42MDAxIDE0LjM5ODQgNS4zMTM1NiAxNC4zOTg0IDQuOTYwMVYyLjI0MDFDMTQuMzk4NCAxLjg4NjY0IDE0LjExMTkgMS42MDAxIDEzLjc1ODQgMS42MDAxWiIgZmlsbD0iI2ZmZiIvPgo8cGF0aCBkPSJNNCAxMkwxMiA0TDQgMTJaIiBmaWxsPSIjZmZmIi8%2BCjxwYXRoIGQ9Ik00IDEyTDEyIDQiIHN0cm9rZT0iI2ZmZiIgc3Ryb2tlLXdpZHRoPSIxLjUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIvPgo8L3N2Zz4K&logoColor=ffffff)](https://zread.ai/xuyimingwork/vue-asyncx)

</div>

## Features

- Cut async boilerplate by 40%+, so you can focus on business logic
- Related state is generated and named automatically, making the code self-explanatory
- Built-in race-condition handling, preventing data corruption from concurrent requests
- Plugin-based addon architecture — async capabilities are composable and extensible
- SSR-friendly: no browser dependencies, safe and controllable on the server
- Compatible with Vue 3 / Vue 2.7, zero third-party dependencies
- Full TypeScript type design and inference support
- 100% unit test coverage, 300+ cases to keep behavior stable
- AI / Agent friendly: [llms.txt](https://vue-asyncx.js.org/llms.txt) / [llms-full.txt](https://vue-asyncx.js.org/llms-full.txt)

![](./docs/compare-code.png)

## Install

```console
pnpm i vue-asyncx
```

Get started in a few lines:

```ts
import { useAsyncData, useAsync } from 'vue-asyncx'

const { user, queryUser, queryUserLoading } = useAsyncData('user', getUserApi)
const { submit, submitLoading } = useAsync('submit', submitApi)

queryUser('Mike')
submit(formData)
```

## Contents

<!-- toc -->

- [Design Philosophy: Convention Brings Efficiency](#design-philosophy-convention-brings-efficiency)
- [useAsync](#useasync)
  - [Basic usage](#basic-usage)
  - [Custom function names](#custom-function-names)
  - [Pass-through usage](#pass-through-usage)
  - [Immediate execution](#immediate-execution)
  - [Watch execution](#watch-execution)
  - [Post-setup wrapping](#post-setup-wrapping)
  - [API](#api)
- [useAsyncData](#useasyncdata)
  - [Basic usage](#basic-usage-1)
  - [Custom data names](#custom-data-names)
  - [Data state](#data-state)
  - [Initial data](#initial-data)
  - [Using shallowRef](#using-shallowref)
  - [Immediate execution](#immediate-execution-1)
  - [Watch execution](#watch-execution-1)
  - [Post-setup wrapping](#post-setup-wrapping-1)
  - [Mid-flight updates](#mid-flight-updates)
  - [Data expired state](#data-expired-state)
  - [useAsync vs useAsyncData](#useasync-vs-useasyncdata)
  - [API](#api-1)
- [withAddonGroup](#withaddongroup)
  - [Basic usage](#basic-usage-2)
  - [Data structure](#data-structure)
  - [Addon features](#addon-features)
  - [Advanced: memory cleanup](#advanced-memory-cleanup)
  - [Misc](#misc)
- [Compatibility](#compatibility)

<!-- tocstop -->

<!-- shared:naming -->
## Design Philosophy: Convention Brings Efficiency

<!-- Generated by scripts/sync-docs.mjs from usage.md + docs/shared. Do not edit manually. -->

Unlike [`useRequest`](https://ahooks.js.org/hooks/use-request/index), which returns fixed `data`, `loading`, and `error` names, `useAsyncData` names related functions and variables consistently:

- `user`: the `data` updated by the async function
- `queryUser`: the async function that updates `user`
- `queryUserLoading`: the `loading` state while calling `queryUser`

It may feel unfamiliar at first, but this approach improves both readability and productivity — especially in large projects and multi-person teams.

When you see a `queryUserLoading` variable in code, you immediately know it relates to the `user` variable and the `queryUser` function.

And all of this is available via autocomplete.

![](./docs/demo-basic.gif)
<!-- /shared:naming -->

<!-- shared:use-async -->
## useAsync

<!-- Generated by scripts/sync-docs.mjs from usage.md + docs/shared. Do not edit manually. -->

`useAsync` wraps an async function and provides related reactive state such as loading, error, and arguments.

> If you need to display the result of an async operation — for example calling `queryUser` and showing `user` data — prefer [`useAsyncData`](#useasyncdata)

### Basic usage

```ts
const {
  confirm,
  confirmLoading,
} = useAsync('confirm', () => {
  return api.confirm()
})

confirm()
```

### Custom function names

`useAsync` derives the names of the function and related state from the name you pass in.

```ts
const {
  init,
  initLoading
} = useAsync('init', () => {
  return api.init()
})

init()
```

`useAsync` can also destructure states such as `initArguments` and `initError` (see [API](#api)).

> This approach can greatly improve code readability. See the design details: [Naming convention](https://vue-asyncx.js.org/introduction.html#naming-convention)

### Pass-through usage

The function returned by `useAsync` wraps the original function and can receive arguments and return results as-is.

```ts
const { confirm } = useAsync('confirm', (id: string, payload: any) => {
  return api.confirm(id, payload)
})

confirm('item1', { force: true })

confirm('item2', { force: false })
  .then(result => {
    console.log('confirm result:', result)
  })
```

`useAsync` does not change how you call the function, whether it returns a sync result or an async Promise.

If you need to display `result`, prefer `useAsyncData`.

#### Error handling

`useAsync` does not swallow errors. The wrapped function still returns the original result or Promise: a failed async call rejects the returned Promise, and a synchronous throw propagates synchronously. `{name}Error` is only a reactive record of the latest error and does not handle the rejection for you.

```ts
const { confirm, confirmError } = useAsync('confirm', api.confirm)

try {
  await confirm()
} catch (error) {
  // Handle the failure; confirmError.value is also set
}
```

### Immediate execution

By default, the function does not run automatically. Set `options.immediate = true` to call it automatically.

```ts
const { 
  init, 
  initLoading 
} = useAsync('init', () => {
  return api.init()
}, { immediate: true })
```

### Watch execution

You can also run it when a Vue reactive value changes.

```ts
const { 
  init, 
  initLoading 
} = useAsync('init', () => {
  if (!props.id) return
  return api.init(props.id)
}, { 
  watch: () => props.id,
  immediate: true  
})
```

The above is equivalent to:

```ts
const { init, initLoading } = useAsync('init', () => {
  if (!props.id) return
  return api.init(props.id)
})
watch(() => props.id, () => init(), { immediate: true })
```

> `options.watch` supports all [Vue watch WatchSource](https://vuejs.org/api/reactivity-core.html#watch) values.

> Note: by default, `watch` and `immediate` call the wrapped function with **no arguments** — the watcher's `newValue` is not forwarded automatically. Read reactive values through the closure (`() => api.init(props.id)`), or forward arguments explicitly with `watchOptions.handlerCreator`.

#### Watch options

For other Vue watch options such as `once`, `deep`, and `flush`, `useAsync` supports them all via `options.watchOptions`.

```ts
const { 
  init, 
  initLoading 
} = useAsync('init', () => {
  if (!props.id) return
  return api.init(props.id)
}, { 
  watch: () => props.id,
  watchOptions: {
    once: true,
  }  
})
```

> Note: `options.watchOptions.immediate` takes priority over `options.immediate`.

#### Watch handler

When you need to filter the watched source, configure `options.watchOptions.handlerCreator`.

```ts
const { 
  init, 
  initLoading 
} = useAsync('init', (id) => {
  return api.init(id)
}, { 
  watch: () => props.id,
  watchOptions: {
    handlerCreator(fn) {
      return (newId, oldId, onCleanup) => {
        if (!newId) return
        fn(newId)
      }
    },
  }  
})
```

### Post-setup wrapping

Use `options.setup` to rewrite the final function or inject extra behavior around calls.

#### Debounce / Throttle

```ts
import { debounce } from 'es-toolkit';

const { 
  init, 
  initLoading 
} = useAsync('init', () => api.init(), { 
  immediate: true,
  setup(fn) {
    return debounce(fn, 500)
  }
})
```

In the example above, `init` is equivalent to `debounce(() => api.init(), 500)`. You can use any `debounce` function you prefer.

Note: the function returned by `options.setup` becomes the final callable. So calls triggered by `options.immediate` and `options.watch` all go through `debounce`.

#### DOM/BOM event listeners / polling

```ts
import { debounce } from "es-toolkit"
import { useEventListener, useIntervalFn } from '@vueuse/core'

const { 
  init, 
  initLoading 
} = useAsync('init', () => api.init(), { 
  immediate: true,
  setup(fn) {
    useEventListener(document, 'visibilitychange', fn)
    useIntervalFn(fn, 1000)
    useEventListener('resize', debounce(fn, 500))
  }
})
```

Inside `options.setup` you can register external listeners just as in a Vue component's `setup`. In the example above, `init` will:

- Run immediately
- Run when document visibility changes
- Poll every 1s
- Run on window resize (debounced)

Because `options.setup` did not return a function, `init` is equivalent to `() => api.init()`.

> Note: if you are not using auto-cleanup helpers like `useEventListener`, you need to manually tear down listeners with Vue lifecycle hooks.

### API

#### Return values

| Property                 | Description                                      | Type                 | Default     |
| ------------------------ | ------------------------------------------------ | -------------------- | ----------- |
| `{name}`                   | Wrapped async function                           | `Function`             | -           |
| `{name}Loading`            | Loading state while the async function runs      | `Ref<boolean>`         | `false`       |
| `{name}Arguments`          | Argument list passed to the async function       | `ComputedRef<any[]>`   | `undefined` |
| `{name}ArgumentFirst`      | First value of `{name}Arguments`                 | `ComputedRef<any>`     | `undefined` |
| `{name}Error`              | Error thrown while the async function runs       | `Ref<any>`             | `undefined` |

#### Options

| Property                    | Description                                                                 | Type                                                      | Default |
| --------------------------- | --------------------------------------------------------------------------- | --------------------------------------------------------- | ------- |
| immediate                   | Whether to run immediately                                                  | boolean                                                   | false   |
| watch                       | Watch source passed to Vue `watch`; runs `handler` when it changes          | Same as Vue WatchSource                                   | -       |
| watchOptions                | Options passed to Vue `watch`                                               | Supports all Vue WatchOptions, plus `handlerCreator`      | -       |
| watchOptions.handlerCreator | Customize the `handler` passed to `watch`                                   | `(fn: Fn) => WatchCallback`                               | -       |
| setup                       | Transform the function or run other initialization                          | `(fn: Fn) => ((...args: any) => any) \\| void`             | -       |
<!-- /shared:use-async -->

<!-- shared:use-async-data -->
## useAsyncData

<!-- Generated by scripts/sync-docs.mjs from usage.md + docs/shared. Do not edit manually. -->

`useAsyncData` manages async data by automatically linking the data, query function, and query state, and providing reactive updates.

> If you don't need to display data and only want to run async actions such as confirm or submit, prefer [`useAsync`](#useasync)

### Basic usage

```ts
const {
  user,
  queryUser,
  queryUserLoading,
} = useAsyncData('user', () => {
  return api.getUser()
})

queryUser()
```

- `user` is the current data
- `queryUser` is the query function that triggers a data update
- `queryUserLoading` is the loading state of the query function

### Custom data names

`useAsyncData` generates the names of the data, query function, and related state from the name you pass in.

```ts
const {
  user,
  queryUser,
  queryUserLoading
} = useAsyncData('user', () => {
  return api.getUser()
})

queryUser()
```

`useAsyncData` can also destructure states such as `userExpired` and `queryUserArguments` (see [API](#api)).

> This approach can greatly improve code readability. See the design details: [Naming convention](https://vue-asyncx.js.org/introduction.html#naming-convention)

### Data state

The `user` data returned by `useAsyncData` is reactive and updates automatically.

```ts
const { user, queryUser } = useAsyncData('user', (id: string) => {
  return api.getUser(id)
})

queryUser('user1')
  .then(result => {
    console.log('user data:', user.value) // same as result
  })

queryUser('user2')
// after it finishes, user.value updates to the new result automatically
```

> `useAsyncData` handles the function return value automatically, whether it is sync or async data.

### Initial data

By default, data is `undefined`. You can set an initial value with `options.initialData`.

```ts
const { user } = useAsyncData('user', () => {
  return api.getUser()
}, { 
  initialData: { name: '', age: 0 }
})
```

### Using shallowRef

By default, data is wrapped with `ref`. Set `options.shallow = true` to use `shallowRef` instead.

```ts
const { user } = useAsyncData('user', () => {
  return api.getUser()
}, { 
  shallow: true 
})
```

### Immediate execution

By default, the function does not run automatically. Set `options.immediate = true` to call it automatically.

```ts
const { 
  user, 
  queryUser,
  queryUserLoading 
} = useAsyncData('user', () => {
  return api.getUser()
}, { immediate: true })
```

### Watch execution

Besides immediate execution, you can also run it when a Vue reactive value changes.

```ts
const { 
  user, 
  queryUser,
  queryUserLoading 
} = useAsyncData('user', () => {
  if (!props.id) return
  return api.getUser(props.id)
}, { 
  watch: () => props.id,
  immediate: true  
})
```

The above is equivalent to:

```ts
const { user, queryUser } = useAsyncData('user', () => {
  if (!props.id) return
  return api.getUser(props.id)
})
watch(() => props.id, () => queryUser(), { immediate: true })
```

> `options.watch` supports all [Vue watch WatchSource](https://vuejs.org/api/reactivity-core.html#watch) values.

> Note: by default, `watch` and `immediate` call the query function with **no arguments** — the watcher's `newValue` is not forwarded automatically. Read reactive values through the closure (`() => api.getUser(props.id)`), or forward arguments explicitly with `watchOptions.handlerCreator`.

#### Watch options

For other Vue watch options such as `once`, `deep`, and `flush`, `useAsyncData` supports them all via `options.watchOptions`.

```ts
const { 
  user, 
  queryUser,
  queryUserLoading 
} = useAsyncData('user', () => {
  if (!props.id) return
  return api.getUser(props.id)
}, { 
  watch: () => props.id,
  watchOptions: {
    once: true,
  }  
})
```

> Note: `options.watchOptions.immediate` takes priority over `options.immediate`.

#### Watch handler

When you need to filter the watched source, configure `options.watchOptions.handlerCreator`.

```ts
const { 
  user, 
  queryUser,
  queryUserLoading 
} = useAsyncData('user', (id) => {
  return api.getUser(id)
}, { 
  watch: () => props.id,
  watchOptions: {
    handlerCreator(fn) {
      return (newId, oldId, onCleanup) => {
        if (!newId) return
        fn(newId)
      }
    },
  }  
})
```

### Post-setup wrapping

Use `options.setup` to rewrite the final function or inject extra behavior around calls.

#### Debounce / Throttle

```ts
import { debounce } from 'es-toolkit';

const { 
  user, 
  queryUser,
  queryUserLoading 
} = useAsyncData('user', () => api.getUser(), { 
  immediate: true,
  setup(fn) {
    return debounce(fn, 500)
  }
})
```

In the example above, `queryUser` is equivalent to `debounce(() => api.getUser(), 500)`. You can use any `debounce` function you prefer.

Note: the function returned by `options.setup` becomes `queryUser`. So calls triggered by `options.immediate` and `options.watch` all go through the debounced function.

#### DOM/BOM event listeners / polling

```ts
import { debounce } from "es-toolkit"
import { useEventListener, useIntervalFn } from '@vueuse/core'

const { 
  user, 
  queryUser,
  queryUserLoading 
} = useAsyncData('user', () => api.getUser(), { 
  immediate: true,
  setup(fn) {
    useEventListener(document, 'visibilitychange', fn)
    useIntervalFn(fn, 1000)
    useEventListener('resize', debounce(fn, 500))
  }
})
```

Inside `options.setup` you can register external listeners just as in a Vue component's `setup`. In the example above, `queryUser` will:

- Run immediately
- Run when document visibility changes
- Poll every 1s
- Run on window resize (debounced)

Because `options.setup` did not return a function, `queryUser` is equivalent to `() => api.getUser()`.

> Note: if you are not using auto-cleanup helpers like `useEventListener`, you need to manually tear down listeners with Vue lifecycle hooks.

### Mid-flight updates

When you need to update data while an async function is still running, use `getAsyncDataContext`.

```ts
import { getAsyncDataContext, useAsyncData } from 'vue-asyncx'

const { progress, queryProgress } = useAsyncData('progress', async (init = 0) => {
  const { getData, updateData } = getAsyncDataContext()!
  updateData(init)
  await wait(100)
  updateData(50)
  await wait(100)
  return 100
})

queryProgress(10)
```

> - `getAsyncDataContext` is only available in the **synchronous part** of the `useAsyncData` fetcher; it is `null` inside async callbacks and after `await`
> - It also returns `null` (it does not throw) when called inside `useAsync` instead of `useAsyncData`, or outside a fetcher entirely
> - Its return type is `{ getData, updateData } | null`, so in strict TypeScript guard or assert non-null before destructuring
> - `getData` and `updateData` already handle race conditions internally, so you don't need to worry about them when using these APIs

Further reading: [Advanced usage: time slicing with mid-flight updates](https://juejin.cn/post/7600068631359963142)

### Data expired state

`useAsyncData` provides a `{name}Expired` state to indicate whether the data is expired.

When data becomes expired:
- An in-flight call updates data, then the call errors
- A successful call is followed by a later call that errors

Difference from `error`:
- `error` follows the call — it resets as soon as a new call starts
- `expired` follows the data — only mid-flight updates or result updates from a new call affect `expired`

```ts
const { user, userExpired, queryUser, queryUserError } = useAsyncData('user', (id) => {
  return api.getUser(id)
})

// case1: p1 ok, p2 error — data from p1, error from p2, expired is true
queryUser('user1') // success, user.value updates
queryUser('user2') // failure, user.value stays as user1 data, userExpired.value is true

// case2: p1 ok, p2 error, p3 pending — data from p1, error is undefined, expired is true
queryUser('user1') // success
queryUser('user2') // failure
queryUser('user3') // in progress, userExpired.value remains true

// case3: p1 ok, p2 error, p3 update — data from p3, error is undefined, expired is false
queryUser('user1') // success
queryUser('user2') // failure
queryUser('user3') // success, user.value updates, userExpired.value is false
```

### useAsync vs useAsyncData

- [`useAsync`](#useasync): focused on executing an “action”
- [`useAsyncData`](#useasyncdata): focused on displaying “data”

If you care about “what action to run”, use [`useAsync`](#useasync).

If you need to “display asynchronously fetched data”, use [`useAsyncData`](#useasyncdata).

### API

#### Return values

| Property                   | Description                                      | Type                                | Default     |
| -------------------------- | ------------------------------------------------ | ----------------------------------- | ----------- |
| `{name}`                     | Return data of the async function                | `Ref<Data>` \| `ShallowRef<Data>`     | `undefined` |
| `query{Name}`                | Wrapped async function                           | `Function`                            | -           |
| `query{Name}Loading`         | Loading state while the async function runs      | `Ref<boolean>`                        | `false`       |
| `query{Name}Arguments`       | Argument list passed to the async function       | `ComputedRef<any[]>`                  | `undefined` |
| `query{Name}ArgumentFirst`   | First value of `query{Name}Arguments`            | `ComputedRef<any>`                    | `undefined` |
| `query{Name}Error`           | Error thrown while the async function runs       | `Ref<any>`                            | `undefined` |
| `{name}Expired`              | Whether the data is expired                      | `Ref<boolean>`                        | `false`       |

#### Options

| Property                      | Description                                                                 | Type                                                      | Default     |
| ----------------------------- | --------------------------------------------------------------------------- | --------------------------------------------------------- | ----------- |
| `initialData`                   | Initial value of data                                                       | `Awaited<ReturnType<Fn>>`                                   | `undefined` |
| `shallow`                       | Store data with `shallowRef`; otherwise use `ref`                           | `boolean`                                                   | `false`       |
| `immediate`                     | Whether to run immediately                                                  | `boolean`                                                   | `false`       |
| `watch`                         | Watch source passed to Vue `watch`; runs `handler` when it changes          | Same as Vue WatchSource                                   | -           |
| `watchOptions`                  | Options passed to Vue `watch`                                               | Supports all Vue WatchOptions, plus `handlerCreator`      | -           |
| `watchOptions.handlerCreator`   | Customize the `handler` passed to `watch`                                   | `(fn: Fn) => WatchCallback`                               | -           |
| `setup`                         | Transform the function or run other initialization                          | `(fn: Fn) => ((...args: any) => any) \| void`             | -           |
<!-- /shared:use-async-data -->

<!-- shared:group -->
## withAddonGroup

<!-- Generated by scripts/sync-docs.mjs from usage.md + docs/shared. Do not edit manually. -->

`withAddonGroup` lets **one async function** be grouped as needed, with independent state per group and support for concurrent calls.

![](./docs/demo-addon-group.gif)

Typical scenarios include:

- Each item in a list has actions such as “confirm / delete / submit”
- Multiple items trigger the same API at the same time, but each needs **its own loading / error / data**
- The operation is semantically “the same”, but the UI has “multiple parallel instances”

### Basic usage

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

### Data structure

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

#### Notes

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

### Addon features

#### 1. Auto-create and sync

- When the async function is called, the corresponding `{name}Group[key]` is created automatically
- Request state for that group (loading / error / data) is synced to `{name}Group[key]` automatically

#### 2. Built-in race-condition handling

- Race-condition logic is the same as when grouping is not used
- No extra configuration is needed to avoid race conditions

### Advanced: memory cleanup

⚠️ **Most scenarios do not need to worry about memory**

Component unmount automatically cleans up all related state. Only consider this when:

- Async state lives in a **global or long-lived component**, and group keys keep growing (for example a **long-lived** paginated or infinite-scroll page)
- You are building a base component that can handle cleanup centrally, such as a paginated list component
- You want to **actively clear old groups** on “context switches”

In those cases, as the number of `key`s grows, `{name}Group` grows with it.

#### Pagination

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

#### Manual cleanup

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

#### Mental model

For memory cleanup, remember these two lines:

- **key**: distinguishes *parallel calls*
- **scope**: defines *the lifecycle of those calls*

If you are unsure whether you need it, don't use it. **Using only `key` already covers 90% of cases.**

### Misc

- Inspired by: [useRequest parallel requests](https://zhuanlan.zhihu.com/p/106796295)
<!-- /shared:group -->

## Compatibility

- TS >= 5.4; can be relaxed to TS >= 4.1
- Vue 3.x / 2.7

# useAsyncData

`useAsyncData` manages async data by automatically linking the data, query function, and query state, and providing reactive updates.

> If you don't need to display data and only want to run async actions such as confirm or submit, prefer [`useAsync`](/hooks/use-async.md)

## Basic usage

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

## Custom data names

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

> This approach can greatly improve code readability. See the design details: [Naming convention](/introduction)

## Data state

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

## Initial data

By default, data is `undefined`. You can set an initial value with `options.initialData`.

```ts
const { user } = useAsyncData('user', () => {
  return api.getUser()
}, { 
  initialData: { name: '', age: 0 }
})
```

## Using shallowRef

By default, data is wrapped with `ref`. Set `options.shallow = true` to use `shallowRef` instead.

```ts
const { user } = useAsyncData('user', () => {
  return api.getUser()
}, { 
  shallow: true 
})
```

## Immediate execution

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

## Watch execution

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

### Watch options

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

### Watch handler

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

## Post-setup wrapping

Use `options.setup` to rewrite the final function or inject extra behavior around calls.

### Debounce / Throttle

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

### DOM/BOM event listeners / polling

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

## Mid-flight updates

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

## Data expired state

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

## useAsync vs useAsyncData

- [`useAsync`](/hooks/use-async.md): focused on executing an “action”
- [`useAsyncData`](/hooks/use-async-data.md): focused on displaying “data”

If you care about “what action to run”, use [`useAsync`](/hooks/use-async.md).

If you need to “display asynchronously fetched data”, use [`useAsyncData`](/hooks/use-async-data.md).

## API

### Return values

| Property                   | Description                                      | Type                                | Default     |
| -------------------------- | ------------------------------------------------ | ----------------------------------- | ----------- |
| `{name}`                     | Return data of the async function                | `Ref<Data>` \| `ShallowRef<Data>`     | `undefined` |
| `query{Name}`                | Wrapped async function                           | `Function`                            | -           |
| `query{Name}Loading`         | Loading state while the async function runs      | `Ref<boolean>`                        | `false`       |
| `query{Name}Arguments`       | Argument list passed to the async function       | `ComputedRef<any[]>`                  | `undefined` |
| `query{Name}ArgumentFirst`   | First value of `query{Name}Arguments`            | `ComputedRef<any>`                    | `undefined` |
| `query{Name}Error`           | Error thrown while the async function runs       | `Ref<any>`                            | `undefined` |
| `{name}Expired`              | Whether the data is expired                      | `Ref<boolean>`                        | `false`       |

### Options

| Property                      | Description                                                                 | Type                                                      | Default     |
| ----------------------------- | --------------------------------------------------------------------------- | --------------------------------------------------------- | ----------- |
| `initialData`                   | Initial value of data                                                       | `Awaited<ReturnType<Fn>>`                                   | `undefined` |
| `shallow`                       | Store data with `shallowRef`; otherwise use `ref`                           | `boolean`                                                   | `false`       |
| `immediate`                     | Whether to run immediately                                                  | `boolean`                                                   | `false`       |
| `watch`                         | Watch source passed to Vue `watch`; runs `handler` when it changes          | Same as Vue WatchSource                                   | -           |
| `watchOptions`                  | Options passed to Vue `watch`                                               | Supports all Vue WatchOptions, plus `handlerCreator`      | -           |
| `watchOptions.handlerCreator`   | Customize the `handler` passed to `watch`                                   | `(fn: Fn) => WatchCallback`                               | -           |
| `setup`                         | Transform the function or run other initialization                          | `(fn: Fn) => ((...args: any) => any) \| void`             | -           |

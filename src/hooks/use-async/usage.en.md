# useAsync

`useAsync` wraps an async function and provides related reactive state such as loading, error, and arguments.

> If you need to display the result of an async operation — for example calling `queryUser` and showing `user` data — prefer [`useAsyncData`](/hooks/use-async-data.md)

## Basic usage

```ts
const {
  confirm,
  confirmLoading,
} = useAsync('confirm', () => {
  return api.confirm()
})

confirm()
```

## Custom function names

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

> This approach can greatly improve code readability. See the design details: [Naming convention](/introduction)

## Pass-through usage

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

### Error handling

`useAsync` does not swallow errors. The wrapped function still returns the original result or Promise: a failed async call rejects the returned Promise, and a synchronous throw propagates synchronously. `{name}Error` is only a reactive record of the latest error and does not handle the rejection for you.

```ts
const { confirm, confirmError } = useAsync('confirm', api.confirm)

try {
  await confirm()
} catch (error) {
  // Handle the failure; confirmError.value is also set
}
```

## Immediate execution

By default, the function does not run automatically. Set `options.immediate = true` to call it automatically.

```ts
const { 
  init, 
  initLoading 
} = useAsync('init', () => {
  return api.init()
}, { immediate: true })
```

## Watch execution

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

### Watch options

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

### Watch handler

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

## Post-setup wrapping

Use `options.setup` to rewrite the final function or inject extra behavior around calls.

### Debounce / Throttle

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

### DOM/BOM event listeners / polling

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

## API

### Return values

| Property                 | Description                                      | Type                 | Default     |
| ------------------------ | ------------------------------------------------ | -------------------- | ----------- |
| `{name}`                   | Wrapped async function                           | `Function`             | -           |
| `{name}Loading`            | Loading state while the async function runs      | `Ref<boolean>`         | `false`       |
| `{name}Arguments`          | Argument list passed to the async function       | `ComputedRef<any[]>`   | `undefined` |
| `{name}ArgumentFirst`      | First value of `{name}Arguments`                 | `ComputedRef<any>`     | `undefined` |
| `{name}Error`              | Error thrown while the async function runs       | `Ref<any>`             | `undefined` |

### Options

| Property                    | Description                                                                 | Type                                                      | Default |
| --------------------------- | --------------------------------------------------------------------------- | --------------------------------------------------------- | ------- |
| immediate                   | Whether to run immediately                                                  | boolean                                                   | false   |
| watch                       | Watch source passed to Vue `watch`; runs `handler` when it changes          | Same as Vue WatchSource                                   | -       |
| watchOptions                | Options passed to Vue `watch`                                               | Supports all Vue WatchOptions, plus `handlerCreator`      | -       |
| watchOptions.handlerCreator | Customize the `handler` passed to `watch`                                   | `(fn: Fn) => WatchCallback`                               | -       |
| setup                       | Transform the function or run other initialization                          | `(fn: Fn) => ((...args: any) => any) \\| void`             | -       |

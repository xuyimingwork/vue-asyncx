<div align="center">

# Vue Asyncx

[English](./README.en.md) | **简体中文**

**语义化的 Vue 异步组合式工具库**

不重复、有语义，天然防竞态、自由可扩展

[![npm](https://img.shields.io/npm/v/vue-asyncx)](https://www.npmjs.com/package/vue-asyncx)
[![npm downloads](https://img.shields.io/npm/dm/vue-asyncx)](https://www.npmjs.com/package/vue-asyncx)
[![Test Status](https://github.com/xuyimingwork/vue-asyncx/actions/workflows/test.yml/badge.svg)](https://github.com/xuyimingwork/vue-asyncx/actions/workflows/test.yml)
[![codecov](https://codecov.io/gh/xuyimingwork/vue-asyncx/graph/badge.svg)](https://codecov.io/gh/xuyimingwork/vue-asyncx)

📚 [文档](https://vue-asyncx.js.org/) · 🎮 [Playground](https://www.typescriptlang.org/play/?ts=5.9.3#code/PQKhCgAIUg3BXApgWgIYGcCeA7AxgD0kH95QCldAuT0Gj5QCH-A5uUADvQVWVAGJUFhNQIXNBIf6hgBVMAHRAGVcAJwCW-AC6QACgBtUmAOaiA9vGwATQFj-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) · 🤖 [llms.txt](https://vue-asyncx.js.org/llms.txt)

[![DeepWiki](https://deepwiki.com/badge.svg)](https://deepwiki.com/xuyimingwork/vue-asyncx)
[![zread](https://img.shields.io/badge/Ask_Zread-_.svg?style=flat&color=00b0aa&labelColor=000000&logo=data%3Aimage%2Fsvg%2Bxml%3Bbase64%2CPHN2ZyB3aWR0aD0iMTYiIGhlaWdodD0iMTYiIHZpZXdCb3g9IjAgMCAxNiAxNiIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTQuOTYxNTYgMS42MDAxSDIuMjQxNTZDMS44ODgxIDEuNjAwMSAxLjYwMTU2IDEuODg2NjQgMS42MDE1NiAyLjI0MDFWNC45NjAxQzEuNjAxNTYgNS4zMTM1NiAxLjg4ODEgNS42MDAxIDIuMjQxNTYgNS42MDAxSDQuOTYxNTZDNS4zMTUwMiA1LjYwMDEgNS42MDE1NiA1LjMxMzU2IDUuNjAxNTYgNC45NjAxVjIuMjQwMUM1LjYwMTU2IDEuODg2NjQgNS4zMTUwMiAxLjYwMDEgNC45NjE1NiAxLjYwMDFaIiBmaWxsPSIjZmZmIi8%2BCjxwYXRoIGQ9Ik00Ljk2MTU2IDEwLjM5OTlIMi4yNDE1NkMxLjg4ODEgMTAuMzk5OSAxLjYwMTU2IDEwLjY4NjQgMS42MDE1NiAxMS4wMzk5VjEzLjc1OTlDMS42MDE1NiAxNC4xMTM0IDEuODg4MSAxNC4zOTk5IDIuMjQxNTYgMTQuMzk5OUg0Ljk2MTU2QzUuMzE1MDIgMTQuMzk5OSA1LjYwMTU2IDE0LjExMzQgNS42MDE1NiAxMy43NTk5VjExLjAzOTlDNS42MDE1NiAxMC42ODY0IDUuMzE1MDIgMTAuMzk5OSA0Ljk2MTU2IDEwLjM5OTlaIiBmaWxsPSIjZmZmIi8%2BCjxwYXRoIGQ9Ik0xMy43NTg0IDEuNjAwMUgxMS4wMzg0QzEwLjY4NSAxLjYwMDEgMTAuMzk4NCAxLjg4NjY0IDEwLjM5ODQgMi4yNDAxVjQuOTYwMUMxMC4zOTg0IDUuMzEzNTYgMTAuNjg1IDUuNjAwMSAxMS4wMzg0IDUuNjAwMUgxMy43NTg0QzE0LjExMTkgNS42MDAxIDE0LjM5ODQgNS4zMTM1NiAxNC4zOTg0IDQuOTYwMVYyLjI0MDFDMTQuMzk4NCAxLjg4NjY0IDE0LjExMTkgMS42MDAxIDEzLjc1ODQgMS42MDAxWiIgZmlsbD0iI2ZmZiIvPgo8cGF0aCBkPSJNNCAxMkwxMiA0TDQgMTJaIiBmaWxsPSIjZmZmIi8%2BCjxwYXRoIGQ9Ik00IDEyTDEyIDQiIHN0cm9rZT0iI2ZmZiIgc3Ryb2tlLXdpZHRoPSIxLjUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIvPgo8L3N2Zz4K&logoColor=ffffff)](https://zread.ai/xuyimingwork/vue-asyncx)

</div>

## 特性

- 异步样板代码减少 40%+，专注业务逻辑本身
- 关联状态自动生成并命名，代码结构自解释
- 内建竞态处理机制，避免并发请求导致的数据错乱
- 插件化 addon 架构，异步能力可组合、可扩展
- SSR 友好设计，无浏览器依赖，服务端执行安全可控
- 兼容 Vue 3 / Vue 2.7，零第三方依赖
- 完整的 TypeScript 类型设计与推导支持
- 100% 单元测试覆盖，300+ 用例保障行为稳定
- AI / Agent 友好：[llms.txt](https://vue-asyncx.js.org/llms.txt) / [llms-full.txt](https://vue-asyncx.js.org/llms-full.txt)

![](./docs/compare-code.png)

## 安装

```console
pnpm i vue-asyncx
```

几行上手：

```ts
import { useAsyncData, useAsync } from 'vue-asyncx'

const { user, queryUser, queryUserLoading } = useAsyncData('user', getUserApi)
const { submit, submitLoading } = useAsync('submit', submitApi)

queryUser('Mike')
submit(formData)
```

## 目录

<!-- toc -->

- [设计哲学：约定带来效率](#设计哲学约定带来效率)
- [useAsync](#useasync)
  - [基本用法](#基本用法)
  - [函数名称自定义](#函数名称自定义)
  - [原样使用](#原样使用)
  - [立即执行](#立即执行)
  - [watch 执行](#watch-执行)
  - [后置包装](#后置包装)
  - [API](#api)
- [useAsyncData](#useasyncdata)
  - [基本用法](#基本用法-1)
  - [数据名称自定义](#数据名称自定义)
  - [数据状态](#数据状态)
  - [初始数据](#初始数据)
  - [使用 shallowRef](#使用-shallowref)
  - [立即执行](#立即执行-1)
  - [watch 执行](#watch-执行-1)
  - [后置包装](#后置包装-1)
  - [中途更新](#中途更新)
  - [数据过期状态](#数据过期状态)
  - [useAsync vs useAsyncData](#useasync-vs-useasyncdata)
  - [API](#api-1)
- [withAddonGroup](#withaddongroup)
  - [基本用法](#基本用法-2)
  - [数据结构](#数据结构)
  - [插件特性](#插件特性)
  - [进阶：内存释放](#进阶内存释放)
  - [其它](#其它)
- [兼容性](#兼容性)

<!-- tocstop -->

<!-- shared:naming -->
## 设计哲学：约定带来效率

<!-- 由 scripts/sync-docs.mjs 从 usage.md + docs/shared 生成，请勿手动修改 -->

与 [`useRequest`](https://ahooks.js.org/hooks/use-request/index) 返回固定的 `data`、`loading`、`error` 不同，`useAsyncData` 将关联的函数、变量统一命名：

- `user`：由异步函数更新的数据 `data`
- `queryUser`：更新 `user` 的异步函数
- `queryUserLoading`：调用 `queryUser` 时的 `loading` 状态

刚接触可能有些不习惯，但这种方式带来可读性和效率的双重提升，在大型项目、多人团队中尤为明显。

代码中看到 `queryUserLoading` 变量，就知道它和 `user` 变量以及 `queryUser` 函数有关。

并且这一切，都可以自动提示。

![](./docs/demo-basic.gif)
<!-- /shared:naming -->

<!-- shared:use-async -->
## useAsync

<!-- 由 scripts/sync-docs.mjs 从 usage.md + docs/shared 生成，请勿手动修改 -->

`useAsync` 用于封装异步函数，并提供关联的 loading、error、arguments 等响应式状态。

> 如果需要展示异步操作的结果，比如调用 `queryUser` 并展示 `user` 数据，建议使用 [`useAsyncData`](#useasyncdata)

### 基本用法

```ts
const {
  confirm,
  confirmLoading,
} = useAsync('confirm', () => {
  return api.confirm()
})

confirm()
```

### 函数名称自定义

`useAsync` 会根据传入的名称派生函数、关联状态的名称。

```ts
const {
  init,
  initLoading
} = useAsync('init', () => {
  return api.init()
})

init()
```

`useAsync` 还能解构出 `initArguments`、`initError` 等状态（见 [API](#api)）。

> 这种方式可以带来代码可读性上的巨大提升，详细设计见：[命名约定](https://vue-asyncx.js.org/introduction.html#naming-convention)

### 原样使用

`useAsync` 返回的函数是对传入函数的包装，可以原样接收参数、返回结果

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

`useAsync` 不会改变函数的调用方式，无论返回是同步结果还是异步 Promise

如果需要展示 `result`，建议使用 `useAsyncData`

#### 错误处理

`useAsync` 不会吞掉错误。包装后的函数仍返回原始结果或 Promise：异步失败时返回的 Promise 仍会 reject，同步抛错也会同步抛出。`{name}Error` 只是最新错误的响应式记录，不会替你处理 rejection。

```ts
const { confirm, confirmError } = useAsync('confirm', api.confirm)

try {
  await confirm()
} catch (error) {
  // 处理失败；同时 confirmError.value 也会被赋值
}
```

### 立即执行

默认情况下，函数不会自动执行，可以设置 `options.immediate = true` 自动调用函数。

```ts
const { 
  init, 
  initLoading 
} = useAsync('init', () => {
  return api.init()
}, { immediate: true })
```

### watch 执行

还可以在 Vue 响应式变量变化时执行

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

上面的写法等价于：

```ts
const { init, initLoading } = useAsync('init', () => {
  if (!props.id) return
  return api.init(props.id)
})
watch(() => props.id, () => init(), { immediate: true })
```

> `options.watch` 支持所有 [Vue watch 的 WatchSource](https://vuejs.org/api/reactivity-core.html#watch)

> 注意：默认情况下，`watch` 和 `immediate` 触发包装函数时**不会传入参数**，watch 的新值 `newValue` 不会自动透传。请通过闭包读取响应式值（`() => api.init(props.id)`），或使用 `watchOptions.handlerCreator` 显式转发参数。

#### watch 选项

对于 Vue watch 的其它配置，如 `once`、`deep`、`flush` 等，`useAsync` 全支持，可以通过 `options.watchOptions` 配置。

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

> 注：`options.watchOptions.immediate` 优先级高于 `options.immediate`

#### watch handler

对于需要过滤监听源的场景，可以通过 `options.watchOptions.handlerCreator` 配置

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

### 后置包装

可以通过 `options.setup` 改写最终的函数或在函数调用前后注入额外行为

#### Debounce、Throttle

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

上面例子中，`init` 等价于 `debounce(() => api.init(), 500)`。可以使用任意你喜欢的 `debounce` 函数。

注意：`options.setup` 返回的函数会成为最终调用的函数。所以 `options.immediate`、`options.watch` 触发的调用都是 `debounce` 后的。

#### DOM/BOM 事件监听 / 轮询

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

在 `options.setup` 中可以像在 vue 组件的 `setup` 中一样注册外部监听器。在上面的例子中，`init` 会：

- 立即调用
- 文档显示隐藏时调用
- 间隔 1s 轮询
- 窗口尺寸变化时调用（`debounce` 版本）

由于 `options.setup` 没返回函数，此时 `init` 等价于 `() => api.init()`

> 注意，如果没有使用 `useEventListener` 等自动卸载的工具函数，你需要使用 vue 生命周期钩子手动卸载。

### API

#### 响应

| 属性                     | 描述                            | 类型             | 默认值    |
| ------------------------ | ------------------------------- | ---------------- | --------- |
| `{name}`                   | 包装后的异步函数                | `Function`         | -         |
| `{name}Loading`            | 异步函数执行时的加载状态        | `Ref<boolean>`     | `false`     |
| `{name}Arguments`          | 异步函数执行时的传入的参数列表  | `ComputedRef<any[]>` | `undefined`        |
| `{name}ArgumentFirst`      | 参数列表 `{name}Arguments` 的首个值      | `ComputedRef<any>` | `undefined` |
| `{name}Error`              | 异步函数执行时的异常            | `Ref<any>`         | `undefined` |

#### 配置

| 配置名                      | 描述                                                  | 类型                                                    | 默认值    |
| --------------------------- | ----------------------------------------------------- | ------------------------------------------------------- | --------- |
| immediate                   | 是否立即执行                                          | boolean                                                 | false     |
| watch                       | 传入 vue watch 的侦听数据源，发生变动时执行 `handler` | 与 vue WatchSource 一致                                 | -         |
| watchOptions                | 传入 vue watch 的配置项                               | 支持全部 Vue WatchOptions，另有 `handlerCreator` 配置项 | -         |
| watchOptions.handlerCreator | 自定义传入 `watch` 的 `handler`                       | `(fn: Fn) => WatchCallback`                             | -         |
| setup                       | 转换函数或执行其它初始化操作                          | `(fn: Fn) => ((...args: any) => any) \\| void`           | -         |
<!-- /shared:use-async -->

<!-- shared:use-async-data -->
## useAsyncData

<!-- 由 scripts/sync-docs.mjs 从 usage.md + docs/shared 生成，请勿手动修改 -->

`useAsyncData` 用于管理异步数据，将数据、查询函数、查询函数的状态等内容自动关联，提供响应式数据更新。

> 如果不需要展示数据，只是执行 confirm、submit 等异步操作，建议使用 [`useAsync`](#useasync)

### 基本用法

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

- `user` 是当前数据
- `queryUser` 是触发数据更新的查询函数
- `queryUserLoading` 表示查询函数调用的加载状态

### 数据名称自定义

`useAsyncData` 会根据传入的名称生成数据、查询函数以及关联状态的名称。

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

`useAsyncData` 还能解构出 `userExpired`、`queryUserArguments` 等状态（见 [API](#api)）。

> 这种方式可以带来代码可读性上的巨大提升，详细设计见：[命名约定](https://vue-asyncx.js.org/introduction.html#naming-convention)

### 数据状态

`useAsyncData` 返回的 `user` 数据是响应式的，会自动更新

```ts
const { user, queryUser } = useAsyncData('user', (id: string) => {
  return api.getUser(id)
})

queryUser('user1')
  .then(result => {
    console.log('user data:', user.value) // 与 result 相同
  })

queryUser('user2')
// 结束后 user.value 会自动更新为新的结果
```

> `useAsyncData` 会自动处理函数的返回值，无论是同步数据还是异步数据

### 初始数据

默认情况下，数据是 `undefined`。可以通过 `options.initialData` 设置数据的初始值

```ts
const { user } = useAsyncData('user', () => {
  return api.getUser()
}, { 
  initialData: { name: '', age: 0 }
})
```

### 使用 shallowRef

默认情况下，数据使用 `ref` 包裹。可以通过 `options.shallow = true` 使用 `shallowRef`

```ts
const { user } = useAsyncData('user', () => {
  return api.getUser()
}, { 
  shallow: true 
})
```

### 立即执行

默认情况下，函数不会自动执行。可以设置 `options.immediate = true` 自动调用函数。

```ts
const { 
  user, 
  queryUser,
  queryUserLoading 
} = useAsyncData('user', () => {
  return api.getUser()
}, { immediate: true })
```

### watch 执行

除立即执行外，还可以在 Vue 响应式变量变化时执行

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

上面的写法等价于：

```ts
const { user, queryUser } = useAsyncData('user', () => {
  if (!props.id) return
  return api.getUser(props.id)
})
watch(() => props.id, () => queryUser(), { immediate: true })
```

> `options.watch` 支持所有 [Vue watch 的 WatchSource](https://vuejs.org/api/reactivity-core.html#watch)

> 注意：默认情况下，`watch` 和 `immediate` 触发查询函数时**不会传入参数**，watch 的新值 `newValue` 不会自动透传。请通过闭包读取响应式值（`() => api.getUser(props.id)`），或使用 `watchOptions.handlerCreator` 显式转发参数。

#### watch 选项

对于 Vue watch 的其它配置，如 `once`、`deep`、`flush` 等，`useAsyncData` 全支持，可以通过 `options.watchOptions` 配置。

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

> 注：`options.watchOptions.immediate` 优先级高于 `options.immediate`

#### watch handler

对于需要过滤监听源的场景，可以通过 `options.watchOptions.handlerCreator` 配置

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

### 后置包装

可以通过 `options.setup` 改写最终的函数或在函数调用前后注入额外行为

#### Debounce、Throttle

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

上面例子中，`queryUser` 等价于 `debounce(() => api.getUser(), 500)`。可以使用任意你喜欢的 `debounce` 函数。

注意：由于 `options.setup` 返回的函数会成为 `queryUser`。因此 `options.immediate`、`options.watch` 配置的调用触发的都是 `debounce` 后的函数。

#### DOM/BOM 事件监听 / 轮询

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

在 `options.setup` 中可以像在 Vue 组件的 `setup` 中一样注册外部监听器。在上面的例子中，`queryUser` 会：

- 立即调用
- 文档显示隐藏时调用
- 间隔 1s 轮询
- 窗口尺寸变化时调用（`debounce` 版本）

由于 `options.setup` 没返回函数，此时 `queryUser` 等价于 `() => api.getUser()`

> 注意，如果没有使用 `useEventListener` 等自动卸载的工具函数，你需要调用 Vue 的生命周期钩子函数手动卸载。

### 中途更新

对于需要在异步函数执行过程中更新数据的场景，可以使用 `getAsyncDataContext`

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

> - `getAsyncDataContext` 仅在 **`useAsyncData` 函数的同步部分**可拿到上下文，异步回调中或 `await` 之后为 `null`
> - 在 `useAsync` 中调用或脱离 fetcher 在外部调用也会返回 `null`（不会抛错）
> - 返回类型为 `{ getData, updateData } | null`，TypeScript 严格模式下解构前需要判空或使用非空断言
> - `getData`、`updateData` 内部已自动处理竞态，使用时无需关心

延伸阅读：[高级用法：利用中途更新实现时间切片](https://juejin.cn/post/7600068631359963142)

### 数据过期状态

`useAsyncData` 提供了 `{name}Expired` 状态，用于标识数据是否过期。

数据过期的场景：
- 某次调用过程更新 data 后，调用报错
- 某次调用成功后，后续调用报错

与 `error` 的区别：
- `error` 跟随调用，新调用发起后 `error` 立即重置
- `expired` 跟随 data，新调用的过程更新或结果更新才会影响 `expired`

```ts
const { user, userExpired, queryUser, queryUserError } = useAsyncData('user', (id) => {
  return api.getUser(id)
})

// case1: p1 ok，p2 error，data 来自 p1，error 来自 p2，expired 为 true
queryUser('user1') // 成功，user.value 更新
queryUser('user2') // 失败，user.value 仍为 user1 的数据，userExpired.value 为 true

// case2: p1 ok，p2 error，p3 pending，data 来自 p1，error 为 undefined，expired 为 true
queryUser('user1') // 成功
queryUser('user2') // 失败
queryUser('user3') // 进行中，userExpired.value 仍为 true

// case3: p1 ok, p2 error，p3 update，data 来自 p3，error 为 undefined，expired 为 false
queryUser('user1') // 成功
queryUser('user2') // 失败
queryUser('user3') // 成功，user.value 更新，userExpired.value 为 false
```

### useAsync vs useAsyncData

- [`useAsync`](#useasync)：关注“动作”的执行
- [`useAsyncData`](#useasyncdata)：关注“数据”的展示

如果你关心“执行什么动作”，使用 [`useAsync`](#useasync)

如果你需要“展示异步获取的数据”，使用 [`useAsyncData`](#useasyncdata)

### API

#### 响应

| 属性                     | 描述                            | 类型             | 默认值    |
| ------------------------ | ------------------------------- | ---------------- | --------- |
| `{name}`                   | 异步函数的返回数据              | `Ref<Data>` \| `ShallowRef<Data>` | `undefined` |
| `query{Name}`              | 包装后的异步函数                | `Function`         | -         |
| `query{Name}Loading`       | 异步函数执行时的加载状态        | `Ref<boolean>`     | `false`     |
| `query{Name}Arguments`     | 异步函数执行时的传入的参数列表  | `ComputedRef<any[]>` | `undefined`        |
| `query{Name}ArgumentFirst` | 参数列表 `query{Name}Arguments` 的首个值 | `ComputedRef<any>` | `undefined` |
| `query{Name}Error`         | 异步函数执行时的异常            | `Ref<any>`         | `undefined` |
| `{name}Expired`            | 数据是否过期                    | `Ref<boolean>`     | `false`     |

#### 配置

| 配置名                      | 描述                                                  | 类型                                                    | 默认值    |
| --------------------------- | ----------------------------------------------------- | ------------------------------------------------------- | --------- |
| `initialData`                 | data 的初始值                                          | `Awaited<ReturnType<Fn>>`                                 | `undefined` |
| `shallow`                     | 使用 `shallowRef` 保存 data，否则 `ref`                | `boolean`                                                 | `false`     |
| `immediate`                   | 是否立即执行                                          | `boolean`                                                 | `false`     |
| `watch`                       | 传入 Vue watch 的侦听数据源，发生变动时执行 `handler` | 与 Vue WatchSource 一致                                 | -         |
| `watchOptions`                | 传入 Vue watch 的配置项                               | 支持全部 Vue WatchOptions，另有 `handlerCreator` 配置项 | -         |
| `watchOptions.handlerCreator` | 自定义传入 `watch` 的 `handler`                       | `(fn: Fn) => WatchCallback`                             | -         |
| `setup`                       | 转换函数或执行其它初始化操作                          | `(fn: Fn) => ((...args: any) => any) \| void`           | -         |
<!-- /shared:use-async-data -->

<!-- shared:group -->
## withAddonGroup

<!-- 由 scripts/sync-docs.mjs 从 usage.md + docs/shared 生成，请勿手动修改 -->

`withAddonGroup` 让**一个异步函数**依据需要进行分组，每个分组状态独立还支持并发调用。

![](./docs/demo-addon-group.gif)

典型场景包括：

- 列表中每一项都有「确认 / 删除 / 提交」等操作
- 多个 item 同时触发相同 API，但需要**各自独立的 loading / error / data**
- 操作在语义上是“同一个”，但在 UI 上是“多个并行实例”

### 基本用法

```ts
const { 
  confirm, 
  confirmGroup 
} = useAsync('confirm', confirmApi, {
  addons: [
    withAddonGroup({
      key: (args) => args[0], // 使用第一个参数作为分组 key
    }),
  ],
})
```

在模板中使用

```vue
<template>
  <div v-for="item in items" :key="item.id">
    <button
      :loading="confirmGroup[item.id]?.loading"
      @click="confirm(item.id)"
    >
      {{ confirmGroup[item.id]?.loading ? '确认中...' : '确认' }}
    </button>
  </div>
</template>
```

👉 每一个 `item.id` 都会自动关联一个独立的 `confirmGroup[item.id]`，不需要为每一项单独封装异步逻辑，也不需要手动管理状态映射。

### 数据结构

`{name}Group` 是一个存放**按 key 分组**数据的 `ComputedRef` 映射，而不是普通的 `reactive({})` 对象：

```ts
confirmGroup[item.id]       // <template> 中：顶层 ComputedRef 会自动解包
confirmGroup.value[item.id] // <script setup> / JS / TS 中：必须使用 .value
```

- 模板中 Vue 会自动解包顶层 `ComputedRef`：使用 `confirmGroup[item.id]?.loading`（模板里**不要**写 `.value`）
- `<script setup>` / JS / TS 中使用 `confirmGroup.value[item.id]?.loading`
- `{name}Group[key]` 内部字段（`loading`、`error`、`data` 等）是普通值，不是 Ref，不需要再写 `.value`

每个 `{name}Group.value[key]` 始终包含以下字段：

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

#### 特点说明

`{name}Group[key]` 是按需生成的。如果某个 key 从未被调用过时，`{name}Group.value[key]` 为 `undefined`，因此访问时需要使用可选链 `?.`

```ts
// ✅ 正确（模板中）
confirmGroup[item.id]?.loading

// ✅ 正确（<script setup> / JS / TS 中）
confirmGroup.value[item.id]?.loading

// ❌ 错误（key 可能尚未存在）
confirmGroup[item.id].loading
confirmGroup.value[item.id].loading
```

> 要欺骗 ts `{name}Group` 包含所有 `key` 很困难，会造成类型与实现不一致，所以统一通过可选链访问（模板之外记得加 `.value`）

### 插件特性

#### 1. 自动创建与同步

- 当异步函数被调用时，对应的 `{name}Group[key]` 会自动创建
- 符合该分组的请求状态（loading / error / data）会自动同步到 `{name}Group[key]`

#### 2. 自动处理竞态

- 竞态逻辑与未分组时的逻辑完全一致
- 无需额外配置即可避免竞态问题

### 进阶：内存释放

⚠️ **大多数场景不需要关心内存问题**

因为组件卸载会自动卸载所有关联变量。只有在以下情况才建议考虑：

- 异步状态存在于**全局或长生命周期组件**中，且分组 key 会持续增长（例如**长时间存在**的分页、无限滚动页面）
- 你在写一些基础组件，可以统一处理，比如分页列表组件
- 你希望在「上下文切换」时，**主动清理旧分组**

此时，随着 `key` 数量增长，`{name}Group` 会随之增长。

#### 分页场景

```ts
const page = ref(1)

const { queryItem, itemGroup } = useAsyncData(
  'item',
  getItemApi,
  {
    addons: [
      withAddonGroup({
        key: (args) => args[0],   // itemId
        scope: () => page.value, // 当前页作为作用域
      }),
    ],
  }
)
```

当 `page` 变化时：

- 上一个 page 下的所有 `{name}Group[key]` 会被自动清理

> `scope` 不是用于区分请求，而是用于定义这些分组何时整体失效。

#### 手动清理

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
// 清理指定 key
clearConfirmGroup('item1')

// 清理全部 group
clearConfirmGroup()
```

> 在请求未结束时清除，请求完成后会自动丢弃。

#### 心智模型

关于内存释放，记住这两句话就够了：

- **key**：区分 *并行调用*
- **scope**：定义 *这些调用的生命周期*

如果不明确是否需要使用，那就不使用。**只用 key，就已经覆盖了 90% 的使用场景。**

### 其它

- 灵感来源：[useRequest 并行请求](https://zhuanlan.zhihu.com/p/106796295)
<!-- /shared:group -->

## 兼容性

- TS >= 5.4；可放宽至 TS >= 4.1
- 支持 Vue 3.x / 2.7

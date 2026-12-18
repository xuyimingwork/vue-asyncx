Unlike [`useRequest`](https://ahooks.js.org/hooks/use-request/index), which returns fixed `data`, `loading`, and `error` names, `useAsyncData` names related functions and variables consistently:

- `user`: the `data` updated by the async function
- `queryUser`: the async function that updates `user`
- `queryUserLoading`: the `loading` state while calling `queryUser`

It may feel unfamiliar at first, but this approach improves both readability and productivity — especially in large projects and multi-person teams.

When you see a `queryUserLoading` variable in code, you immediately know it relates to the `user` variable and the `queryUser` function.

And all of this is available via autocomplete.

![]({{asset:demo-basic.gif}})

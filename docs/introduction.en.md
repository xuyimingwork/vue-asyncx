# Introduction

Vue Asyncx is a semantic async utility library for Vue.

No duplication, semantically named, race-condition-safe by default, freely extensible.

![](./demo-basic.gif)

> In about 30 seconds, async data, requests, and request state are all handled.

## Extreme simplicity
<a id="code-simplify"></a>

Eliminate 40%+ of duplicated code. State is managed automatically, so you keep only pure business logic.

![](./compare-code.png)

## Naming convention
<a id="naming-convention"></a>

Compared with `useAsyncState`, it provides a strongly consistent naming style for common list pages and multi-request scenarios.

Names reveal the business intent. Code becomes self-documenting — better readability, higher efficiency, and a favorite for frontend architecture.

![](./compare-naming.png)

Variable names are autocompleted — no memorization burden, no productivity loss.

![](./vscode-hint.png)

> Convention over configuration — conventions bring efficiency.

## Race-condition immunity
<a id="racing-protection"></a>

Handling race conditions makes even the simplest implementation balloon in size. With `useAsyncData`, your code needs no changes.

> `vue-asyncx` treats race conditions as a first-class concern and protects against them in every scenario.

![](./compare-racing.png)

## Freely extensible
<a id="addon-free"></a>

`vue-asyncx` uses a plugin architecture, so you can extend capabilities easily with addons.

For example, handling grouped request scenarios.

> Even grouped requests remain under race-condition protection!

![](./demo-addon-group.gif)

```ts
const { 
  confirm, 
  confirmLoading, 
  confirmError, 
  confirmGroup // grouped data
} = useAsync('confirm', confirmApi, {
  addons: [withAddonGroup({ key: (args) => args[0] })]
});
```

```html
<div v-for="item in items" :key="item.id" class="item">
  <div class="item-info">
    <div class="item-name">{{ item.name }}</div>
  </div>
  <button
    class="btn-confirm"
    :class="{ loading: confirmGroup[item.id]?.loading }"
    :disabled="confirmGroup[item.id]?.loading"
    @click="confirm(item.id)"
  >
    {{ confirmGroup[item.id]?.loading ? 'Confirming...' : 'Confirm' }}
  </button>
</div>
```

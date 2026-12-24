## 1.12.0

- 文档：单源同步 README 与 VitePress 文档，新增英文文档及 `llms.txt` 生成
- 文档：优化在线演示，时间切片演示支持调整总数
- 构建：新增示例构建与文档同步脚本，完善发布前文档生成流程
- 构建：CI 固定 Playwright 运行环境并升级发布工作流 npm 至 v11

## 1.11.4

- 文档：更新 README 内容，补充英文文档
- 文档：新增 `useAsyncMerged` 方案文档
- 测试：优化 Codecov 上报配置，精简测试上报逻辑
- 测试：修复测试报告文件缺失问题，完善测试结果上报流程
- 构建：重构发布脚本，参考 release-it

## 1.11.3

- 无变更

## 1.11.3-rc.0

- 功能：新增 `.cts` 类型声明文件，支持 `require` 方式引入类型
- 构建：升级构建工具至 Vite 8，优化发布流程与 CI 配置
- 测试：优化 GitHub Actions 多环境测试策略
- 文档：更新变更日志

## 1.11.2 / 1.11.1
> 1.11.1 因跳过了构建步骤导致空包，请升级到 1.11.2
- 修复：`useAsyncData` 使用 `withAddonGroup` 时返回值类型不正确
- 测试：搭建多版本 ts 测试机制

## 1.11.0
- 功能：新增 Vue 2.7 支持
- 功能：新增 vue-asyncx.compat.d.ts，增强 TS < 5.4 类型兼容
- 修复：类型相关问题
- 测试：搭建双版本测试环境
- 测试：补充 CDN 测试
- 文档：补充兼容性说明

## 1.10.1
- 构建：目标调整为从 es6 调整为 es2018
- 文档：官网地址调整为 https://vue-asyncx.js.org/

## 1.10.0
- 功能：支持插件（addon）体系
- 功能：新增 withAddonGroup 插件
- 修复：包装函数丢失自定义属性
- 重构：底层函数执行机制

## 1.9.1
- 修复：options.setup、options.watchOptions.handlerCreator 报错时告警提示
- 修复：getData 竞态安全
- 体验：梳理所有对外报错/告警，提供更准确的报错/告警消息
- 体验：getAsyncDataContext jsdoc 补充使用示例
- 体验：unFirstArgumentEnhanced jsdoc 补充迁移指南
- 测试：重新调整了测试用例，场景覆盖更加全面
- 测试：新增类型测试，保障类型准确性

## 1.9.0
- useAsyncData 支持 getAsyncDataContext 获取上下文
- unFirstArgumentEnhanced / enhanceFirstArgument 标注废弃

## 1.8.0
- useAsyncData 支持配置 setup

## 1.7.0
- useAsyncData 支持配置 shallow 使用 shallowRef

## 1.6.0
- useAsync 返回新增 methodArgumentFirst

## 1.5.4
- UseAsyncDataOptions 支持传入 initialData 参数用于初始化 data 值

## 1.5.3
- unFirstArgumentEnhanced 支持 defaultValue 参数

## 1.5.2 
- README 文件更新

## 1.5.1
- firstArgumentEnhanced 增加对 fn() 与 fn(undefined) 的区分
- README 更新

## 1.5.0
- useAsyncData 支持中途更新 data
  - 新增 options.enhanceFirstArgument 配置
  - 新增 unFirstArgumentEnhanced 函数，用于方便解构首个参数

## 1.4.0
- watchOptions 新增 handlerCreator 参数用于自定义 watch 的 handler 函数
  - handlerCreator 接收当前的 method 作为参数并返回 watch 的 handler
  - 通过自定义 handler，现在可以自定义 method 的调用时机

## 1.3.0
- useAsync 返回新增 methodError
  - 保存上一次调用的错误信息，新调用开始后重置
- useAsyncData 返回新增 dataExpired
  - 该字段标识 data 数据是否过期
  - 当 data 在上次调用结束后未能正常更新，则标注为过期
  - 注意：仅开始执行函数并不会导致数据过期，只有在函数执行完成后才开始过期判断
- 修复多次执行异步函数响应异常导致的数据不一致情况

## 1.2.0

- useAsync 返回新增 methodArguments
  - 保存调用方法时的入参信息，方法调用结束后重置置为 undefined

## 1.1.0

- 支持 watchOptions 参数
  - options 与 watchOptions 中都存在 immediate 时，以 watchOptions 中为准

## 1.0.4

> 大事记：24年07月24日，包版本替换内部项目版本

- 更新 README
- 更新 keywords

## 1.0.3

- 移除 lodash-es 依赖
- 调整 vitest 依赖位置到开发依赖

## 1.0.2

- 测试：搭建测试体系
- 文档：添加 README
- 其它：添加协议、仓库链接到 package.json

## 1.0.1

> 大事记：24年07月23日，内部功能函数独立成包 `vue-asyncx`

- 将业务项目中的 `useAsync`、`useAsyncData` 函数独立到 `vue-asyncx` 库

## 1.0.0

- 试跑 NPM 包发布流程，无实际意义代码

---

## 内部使用版本（未发布，仅做纪念意义）

### 0.2.0

- `useAsyncData` 诞生

### 0.1.0

- `useAsync` 诞生

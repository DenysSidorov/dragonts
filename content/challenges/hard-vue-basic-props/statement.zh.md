**本挑战是 [6 - Simple Vue](//tsch.js.org/6) 的后续，你应该先完成那一题，再在其代码基础上修改来开始本挑战**。

在 Simple Vue 的基础上，选项中现在多了一个 `props` 字段。这是 Vue 的 `props` 选项的简化版本。以下是一些规则。

`props` 是一个对象，其中每个字段都是注入到 `this` 中的真实 prop 的键。注入的 props 可以在所有上下文中访问，包括 `data`、`computed` 和 `methods`。

一个 prop 可以用构造函数定义，也可以用带有 `type` 字段（包含一个或多个构造函数）的对象定义。

例如

```js
props: {
  foo: Boolean
}
// or
props: {
  foo: { type: Boolean }
}
```

应推断为 `type Props = { foo: boolean }`。

当传入多个构造函数时，类型应推断为联合类型。

```ts
props: {
  foo: { type: [Boolean, Number, String] }
}
// -->
type Props = { foo: boolean | number | string }
```

当传入空对象时，该键应推断为 `any`。

更具体的情况请查看测试用例部分。

> 本挑战不考虑 Vue 中的 `required`、`default` 和数组形式的 props。

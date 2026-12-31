[lodash 中的 `get` 函数](https://lodash.com/docs/4.17.15#get)是在 JavaScript 中访问嵌套值的便捷工具。然而在 TypeScript 中，使用这样的函数会丢失类型信息。借助 TS 4.1 即将推出的 [Template Literal Types](https://devblogs.microsoft.com/typescript/announcing-typescript-4-1-beta/#template-literal-types) 特性，就可以为 `get` 正确地添加类型。你能实现它吗？

例如，

```ts
type Data = {
  foo: {
    bar: {
      value: 'foobar',
      count: 6,
    },
    included: true,
  },
  hello: 'world'
}
  
type A = Get<Data, 'hello'> // 'world'
type B = Get<Data, 'foo.bar.count'> // 6
type C = Get<Data, 'foo.bar'> // { value: 'foobar', count: 6 }
```

本挑战不要求访问数组。

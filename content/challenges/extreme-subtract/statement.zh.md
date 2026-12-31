使用 BuildTuple 实现减法类型 Subtraction，即 JavaScript 中的 ` - `。

如果被减数小于减数，结果应为 `never`。

这是一个简单版本。

例如

```ts
Subtract<2, 1> // expect to be 1
Subtract<1, 2> // expect to be never
```

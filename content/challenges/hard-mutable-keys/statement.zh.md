实现高级工具类型 MutableKeys<T>，它把所有可变（非 readonly）的键提取为联合类型。

例如：

```ts
type Keys = MutableKeys<{ readonly foo: string; bar: number }>;
// expected to be “bar”
```

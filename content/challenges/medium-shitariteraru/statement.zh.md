有时你可能想判断一个字符串字面量是否为确定的类型。例如，当你想检查指定为类标识符的类型是否为固定的字符串字面量类型时。

```typescript
type Action<ID extends string> = { readonly id: ID };
```

由于它必须是固定的，下列类型应判断为 false。

* never 类型
* 字符串字面量类型的联合类型
* 嵌入了 string、number、bigint、boolean 的模板字面量类型

判断给定的类型 S 是否为确定的字符串字面量类型。

实现类型 `LengthOfString<S>`，计算模板字符串的长度（如 [298 - Length of String](https://tsch.js.org/298)）：

```ts
type T0 = LengthOfString<"foo"> // 3
```

该类型必须支持几百个字符长的字符串（通常的递归计算受限于 TS 中递归调用的深度，也就是只支持约 45 个字符以内的字符串）。

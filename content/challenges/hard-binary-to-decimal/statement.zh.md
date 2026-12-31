实现 `BinaryToDecimal<S>`，它接受由 0 和 1 组成的精确字符串类型 `S`，并返回把 `S` 视为二进制时对应的精确数字类型。你可以假设 `S` 的长度不超过 8，且 `S` 不为空。

```ts
type Res1 = BinaryToDecimal<'10'>; // expected to be 2
type Res2 = BinaryToDecimal<'0011'>; // expected to be 3
```

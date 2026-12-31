在类型系统中实现 JavaScript 的 `Array.slice` 函数。`Slice<Arr, Start, End>` 接受三个参数，输出应为 `Arr` 从索引 `Start` 到 `End` 的子数组。负数索引应从末尾倒数。

例如

```ts
type Arr = [1, 2, 3, 4, 5]
type Result = Slice<Arr, 2, 4> // expected to be [3, 4]
```

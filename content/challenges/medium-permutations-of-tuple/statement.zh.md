给定泛型元组类型 `T extends unknown[]`，编写一个类型，以联合类型的形式生成 `T` 的所有排列。

例如：

```ts
PermutationsOfTuple<[1, number, unknown]>
// Should return:
// | [1, number, unknown]
// | [1, unknown, number]
// | [number, 1, unknown]
// | [unknown, 1, number]
// | [number, unknown, 1]
// | [unknown, number ,1]
```

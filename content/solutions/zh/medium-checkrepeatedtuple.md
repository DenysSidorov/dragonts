---
id: 27958
title: CheckRepeatedTuple
lang: zh
level: medium
tags: array
origin: ghaiklor
---

## 挑战

判断一个元组类型中是否有相同的成员

For example:

```ts
type CheckRepeatedTuple<[1, 2, 3]>   // false
type CheckRepeatedTuple<[1, 2, 1]>   // true
```

## 解答

本挑战的思路是检查元组中是否包含重复的元素。我们需要逐个取出元素，检查它是否重复。

可以通过推断第一个元素，并检查它是否存在于元组的剩余部分来实现。因此我们推断出第一个元素 `F`，再检查它是否满足 extends 联合类型 `Rest[number]`。

```ts
type CheckRepeatedTuple<T extends unknown[]> = T extends [
  infer F,
  ...infer Rest,
]
  ? F extends Rest[number]
    ? true
    : false
  : false;
```

如果第一个元素 `F` 存在于 `Rest[number]` 中，说明它是重复的，于是返回 `true`。否则，如果不存在，就用元组的剩余部分 `Rest` 递归调用 `CheckRepeatedTuple`，再次推断传入元组的第一个元素，重复这一过程。

```ts
type CheckRepeatedTuple<T extends unknown[]> = T extends [
  infer F,
  ...infer Rest,
]
  ? F extends Rest[number]
    ? true
    : CheckRepeatedTuple<Rest>
  : false;
```

## 参考

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)

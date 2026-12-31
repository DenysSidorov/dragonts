---
id: 25170
title: Replace First
lang: zh
level: medium
tags: infer array
origin: ghaiklor
---

## 挑战

实现类型 ReplaceFirst<T, S, R>，把元组 T 中第一次出现的 S 替换为 R。如果 T 中不存在 S，结果应为 T。

## 解答

这是一个有趣的挑战，我来一步一步地解释。

首先拆分 `T`，推断出列表中的第一项和其余部分，然后检查第一项是否 `extends` 我们要替换的 `S`。如果在列表开头找到了要找的元素，就把它称为 `First`，并返回 `[First, ...Rest]`。

```typescript
type ReplaceFirst<T extends readonly unknown[], S, R> =
  T extends [infer FI, ...infer Rest] ?
     FI extends S ? [R, ...Rest] : T
```

这个解法会替换第一个匹配项，但如果要找的元素在中间或末尾呢？这就需要递归地遍历每个元素。当开头没有找到该元素时，会进入另一个分支进行递归调用，把 `Rest, S, R` 传给 `ReplaceFirst`，逐个检查元素，直到找到匹配的那个。

```typescript
type ReplaceFirst<T extends readonly unknown[], S, R> = T extends [
  infer FI,
  ...infer Rest,
]
  ? FI extends S
    ? [R, ...Rest]
    : [FI, ...ReplaceFirst<Rest, S, R>]
  : T;
```

## 参考

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)

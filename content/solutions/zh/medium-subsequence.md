---
id: 8987
title: Subsequence
lang: zh
level: medium
tags: union
origin: ghaiklor
---

## 挑战

给定一个元素各不相同的数组，返回所有可能的子序列。

子序列是从数组中删除若干元素（也可以不删除）、但不改变剩余元素顺序而得到的序列。

例如：

```typescript
type A = Subsequence<[1, 2]> // [] | [1] | [2] | [1, 2]
```

## 解答

这确实是一道有挑战性的题。解题时，我想起了另一个与它非常相似的挑战 [Permutation](./medium-permutation.md)。那里我们把递归与可变元组类型结合，来获取元组的切片。不过，还是专注于本挑战，一步一步地解决它。

像往常一样，从需要实现的空白类型开始：

```typescript
type Subsequence<T extends any[]> = any;
```

这个挑战看起来相当大，所以我建议先把它拆成更小的任务。采用“分而治之”的方式，实现这个类型会更容易。

假设有一个只含一个元素的元组。要推断它的值，可以使用条件类型：

```typescript
type Subsequence<T extends any[]> = T extends [infer I] ? never : never;
```

当类型参数 `T` 是只含单个元素的元组时，该元素会被推断到类型参数 `I` 中。这样就从元组中得到了元素，可以返回它：

```typescript
type Subsequence<T extends any[]> = T extends [infer I] ? I : never;
```

而当元组中没有元素时，可以返回空元组：

```typescript
type Subsequence<T extends any[]> = T extends [infer I] ? I : [];
```

用这个类型，可以处理没有元素或只有一个元素的元组。但只要在输入元组中再加一个元素，事情就变复杂了。我们的条件类型无法处理多于一个元素的情况，所以把元组的其余部分推断到类型参数 `R` 中：

```typescript
type Subsequence<T extends any[]> = T extends [infer I, ...infer R] ? I : [];
```

至此，输入元组被拆分为类型参数 `I` 中的单个元素和类型参数 `R` 中的其余部分。

根据挑战说明，需要以元组形式返回子序列。因此把返回类型 `I` 包装成元组：

```typescript
type Subsequence<T extends any[]> = T extends [infer I, ...infer R] ? [I] : [];
```

没有递归时，只有一个子序列，但还需要包含元组其余部分的其他子序列。为此，对元组的其余部分（不含 `I` 中的元素）递归调用同一个类型：

```typescript
type Subsequence<T extends any[]> = T extends [infer I, ...infer R]
  ? [I, ...Subsequence<R>]
  : [];
```

剩下的就是把其他序列加入联合类型，从而得到所有可能的结果：

```typescript
type Subsequence<T extends any[]> = T extends [infer I, ...infer R]
  ? [I, ...Subsequence<R>] | Subsequence<R>
  : [];
```

按情况总结一下：

- 当 `T` 是空元组时，条件类型不成立，返回空元组。
- 当 `T` 是只含单个元素的元组时，条件类型成立。该元素会被推断到类型参数 `I` 中，而 `R` 是空元组。用空元组递归调用该类型会返回空元组，如上一点所述。
- 当 `T` 含有多个元素时，它基本上会把元组拆成子元组并递归传递，直到出现上面两种基本情况。结果会汇集到联合类型中。

这样，我们就实现了一个获取元组子序列的类型。

## 参考

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Generic Constraints](https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-constraints)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
- [Union Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#union-types)

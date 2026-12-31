---
id: 296
title: Permutation
lang: zh
level: medium
tags: union
origin: ghaiklor
---

## 挑战

实现联合类型的全排列，将联合类型转换成所有可能的全排列数组的联合类型。

```typescript
type perm = Permutation<'A' | 'B' | 'C'>; // ['A', 'B', 'C'] | ['A', 'C', 'B'] | ['B', 'A', 'C'] | ['B', 'C', 'A'] | ['C', 'A', 'B'] | ['C', 'B', 'A']
```

## 解答

这是我最喜欢的挑战之一。乍看之下它非常复杂，其实不然。

为了理解这个解法，我要讲讲[“分而治之”算法](https://en.wikipedia.org/wiki/Divide-and-conquer_algorithm)。如果找不到某个任务的解法，就试着先解决它的一个子集。与其一开始就求所有元素的排列，不如先从 0 或 1 个元素开始。

如果 `T` 接收到 `never`，就返回空数组。这意味着没有元素，也就没有排列，即空数组。否则，`T` 中有单个元素，而我们知道，单个元素的排列就是该元素本身。用条件类型来表示：

```typescript
type Permutation<T> = T extends never ? [] : [T];
```

用上面的解法，甚至已经能通过一个测试了，即验证只含一个元素的联合类型的排列。和计划的完全一致。

但怎样求两个元素的排列呢？仍然是“分而治之”。例如，我们想求 `Permutation<‘A’ | ‘B’>`，该怎么做？需要取出第一个元素 `A`，再求联合类型其余部分的排列，在本例中就是 `Permutation<‘B’>`。第二个元素 `B` 也一样，取出元素 `B`，再求 `Permutation<‘A’>`。而这正是我们已经会做的！

我来试着直观地展示一下：

```text
Permutation<‘A’ | ‘B’> -> [‘A’, ...Permutation<‘B’>] + [‘B’, ...Permutation<‘A’>] -> [‘A’, ‘B’] + [‘B’, ‘A’]
```

所以无论递归有多深，最终都会停在递归的基本情况，也就是求单个元素的排列。这种情况的答案是已知的。

那么，怎样在类型系统中表示它呢？TypeScript 中的条件类型对联合类型具有分布性。所以当我们写 `T extends Some<T>`（其中 `T` 是联合类型）时，TypeScript 实际上会取出联合类型 `T` 中的每个元素，并对其应用条件。可以利用这一点，用 `T extends infer U ? U : never` 这样的写法遍历联合类型并取出元素。这样就能在递归调用中排除这些元素。

知道了联合类型的元素，也知道了递归中需要排除什么，就可以实现“分而治之”了。用我们的算法替换 `[T]` 的情况：

```typescript
type Permutation<T> = T extends never
  ? []
  : T extends infer U
  ? [U, ...Permutation<Exclude<T, U>>]
  : [];
```

离答案很近了。理论上它甚至应该能工作，但并没有。哪里出了问题？我们得到的是 `never`，而不是排列。经过一番探究，我发现需要把 `T` 包在数组里：

```typescript
type Permutation<T> = [T] extends [never]
  ? []
  : T extends infer U
  ? [U, ...Permutation<Exclude<T, U>>]
  : [];
```

剩下的是最违反直觉的部分，老实说，我至今也不明白其中发生了什么。在我们的例子中，`T extends infer U` 这种写法并不像我预期的那样工作。当发现只要把类型参数 `T` 复制到另一个类型参数就能解决问题时，我非常震惊：

```typescript
type Permutation<T, C = T> = [T] extends [never]
  ? []
  : C extends infer U
  ? [U, ...Permutation<Exclude<T, U>>]
  : [];
```

## 参考

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)

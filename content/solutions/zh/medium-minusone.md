---
id: 2257
title: MinusOne
lang: zh
level: medium
tags: math
origin: ghaiklor
---

## 挑战

给定一个正整数作为类型的参数，要求返回的类型是该数字减 1。

例如:

```ts
type Zero = MinusOne<1> // 0
type FiftyFour = MinusOne<55> // 54
```

## 解答

这确实是一个有难度的任务。TypeScript 没有提供任何处理数字字面量类型的手段，一点都没有。

所以我们得想办法绕过去，我相信这不会是什么愉快的过程。请理解，这会是一个非常取巧的解法，而且（在写下本文时）我不知道是否有更好的办法。

我先问自己：“我们在哪里用到过数字字面量类型，却没有显式地把它们写成字面量类型？”我能想到的唯一答案就是元组！

在之前的一些挑战中，我们处理过元组，并通过索引访问类型得到了它们的长度。还记得语法吗？非常简单，直接访问元组的 `length` 属性即可。

于是我想，可以创建一个所需长度的元组（长度就是输入的数字），再从中推断出不含最后一个元素的部分。然后获取推断出的元组的长度，也就是少了一个元素的元组的长度。

先从构建所需长度元组的辅助类型开始，我们称它为 `Tuple`：

```typescript
type Tuple<L extends number, T extends unknown[] = []> = never;
```

它接受元组的长度，以及一个保存元组本身的临时累加器。现在需要检查临时累加器是否达到所需长度。为此，我们访问它的 `length` 属性，并与所需长度进行比较：

```typescript
type Tuple<L extends number, T extends unknown[] = []> = T["length"] extends L
  ? never
  : never;
```

一旦得到所需长度的元组，就返回它：

```typescript
type Tuple<L extends number, T extends unknown[] = []> = T["length"] extends L
  ? T
  : never;
```

但在还没有得到所需元组时，需要设法把它构造出来。为此，我们使用递归类型，每次向临时累加器追加一个元素，直到其中的元素数量达到要求：

```typescript
type Tuple<L extends number, T extends unknown[] = []> = T["length"] extends L
  ? T
  : Tuple<L, [...T, unknown]>;
```

现在，如果以 `5` 作为参数调用该类型，就会得到一个包含 5 个 `unknown` 元素的元组。访问该元组的 `length` 属性，会返回数字字面量类型 `5`。这正是我们需要的。

怎样从这样的元组得到数字字面量类型 `4` 呢？可以推断出元组中不含最后一个元素的部分！

```typescript
type MinusOne<T extends number> = Tuple<T> extends [...infer L, unknown]
  ? never
  : never;
```

通过这种写法，类型参数 `L` 中会得到不含最后一个 `unknown` 元素的元组，也就是少了一个元素的元组。

剩下的就是返回 `length` 属性的类型值：

```typescript
type MinusOne<T extends number> = Tuple<T> extends [...infer L, unknown]
  ? L["length"]
  : never;
```

这样，我们就在类型系统中实现了简单的减法。例如调用 `MinusOne<5>`，会得到类型字面量 `4`。

```typescript
type Tuple<L extends number, T extends unknown[] = []> = T["length"] extends L
  ? T
  : Tuple<L, [...T, unknown]>;
type MinusOne<T extends number> = Tuple<T> extends [...infer L, unknown]
  ? L["length"]
  : never;
```

不过请注意，较新的 TypeScript 版本增加了对递归调用的检查。所以老实说，数字大于 50 的测试我们是通不过的。也就是说，我不能说这真的是一个解法。

如果你有更好的想法，欢迎在评论中留言并附上解释。谢谢！

## 参考

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Indexed Access Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)

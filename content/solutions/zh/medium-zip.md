---
id: 4471
title: Zip
lang: zh
level: medium
tags: tuple
origin: ghaiklor
---

## 挑战

在本挑战中，你需要实现类型 `Zip<T, U>`，T 和 U 必须是 `Tuple`

```ts
type exp = Zip<[1, 2], [true, false]> // expected to be [[1, true], [2, false]]
```

## 解答

先声明用来实现本挑战解法的初始类型。类型参数 `T` 接收需要合并的第一个元组，`U` 接收第二个：

```typescript
type Zip<T, U> = any;
```

在深入实现之前，先举例说明这里的“zip”是什么意思。例如，有元组 `[1, 2]` 和元组 `[true, false]`，需要把两个元组的第一个元素组合成新元组 `[1, true]`。然后对第二个元素做同样的事，得到 `[2, false]`。最后把这些元组放入另一个元组 `[[1, true], [2, false]]`。这就是 zip 的含义。

如你所见，需要能够获取元组的第一个元素。可以通过推断来实现！取第一个元组 `T`，从中推断出元素（`TI`）和尾部（`TT`）：

```typescript
type Zip<T, U> = T extends [infer TI, ...infer TT] ? never : never;
```

但还有另一个元组没有考虑到。所以取另一个元组 `U`，做同样的事：推断出元素（`UI`）和尾部（`UT`）：

```typescript
type Zip<T, U> = T extends [infer TI, ...infer TT]
  ? U extends [infer UI, ...infer UT]
    ? never
    : never
  : never;
```

如果两个元组都有元素和尾部，就可以把它们合并。为此，返回由 `TI` 和 `UI` 组成的元组：

```typescript
type Zip<T, U> = T extends [infer TI, ...infer TT]
  ? U extends [infer UI, ...infer UT]
    ? [TI, UI]
    : never
  : never;
```

这里的问题是没有处理其他元素，只得到了一个元组，仅此而已。为了解决这个问题，可以再次调用 `Zip`，并传入两个尾部。另外别忘了，需要的是元组的元组，所以要再用方括号包一层：

```typescript
type Zip<T, U> = T extends [infer TI, ...infer TT]
  ? U extends [infer UI, ...infer UT]
    ? [[TI, UI], Zip<TT, UT>]
    : never
  : never;
```

能递归地合并尾部直到处理完，这很好。但 `Zip` 类型最终会得到元组的元组，它会嵌入到我们的元组的元组中，而这不是我们想要的。需要把它展开，所以在调用 `Zip` 时可以使用可变元组类型来展开元组：

```typescript
type Zip<T, U> = T extends [infer TI, ...infer TT]
  ? U extends [infer UI, ...infer UT]
    ? [[TI, UI], ...Zip<TT, UT>]
    : never
  : never;
```

最后一个问题是，当尾部没有了该怎么办？可以不返回 `never` 类型，而是返回空元组。这样展开时就不会向元组中添加任何内容。

```typescript
type Zip<T, U> = T extends [infer TI, ...infer TT]
  ? U extends [infer UI, ...infer UT]
    ? [[TI, UI], ...Zip<TT, UT>]
    : []
  : [];
```

## 参考

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)

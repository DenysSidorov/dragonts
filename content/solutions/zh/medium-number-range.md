---
id: 8640
title: Number Range
lang: zh
level: medium
tags: union number
origin: ghaiklor
---

## 挑战

有时我们想限制数字的范围……例如。

```ts
type result = NumberRange<2 , 9> //  | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 
```

## 解答

我喜欢与算术有关的挑战，同时又讨厌它们。它们很有挑战性，又建立在各种变通手段之上。我因为有挑战性而喜欢，因为要靠变通手段而讨厌。

不管怎样，先从数字开始。我们需要得到一些特定数字的联合类型。为此可以使用查找类型。例如，有一个包含范围 0-5 的元组，再用 `number` 类型进行查找，就能得到联合类型：

```typescript
type R0 = [0, 1, 2, 3, 4, 5][number];
// R0 is 0 | 1 | 2 | 3 | 4 | 5
```

也就是说，只要有一个包含所需数字的元组，就能解决这个挑战。那么怎样创建它呢？

可以先创建一个特定长度的元组。把创建它的类型称为 `Tuple`。该类型只有一个类型参数 `L`，用来指定元组的长度：

```typescript
type Tuple<L extends number> = any;
```

例如，我们想创建长度为 2 的元组，那么类型参数 `L` 就是 2。需要拿什么与它比较呢？

有了元组，就可以用查找类型得到 `length` 属性。它会以数字形式返回元组的长度。如果元组的长度等于类型参数 `L`，就得到了所需的元组：

```typescript
type Tuple<L extends number> = A["length"] extends L ? never : never;
```

在定义中添加类型参数 `A`（累加器），并默认设为空元组，以修复类型参数 `A` 未定义的编译错误：

```typescript
type Tuple<L extends number, A extends never[] = []> = A["length"] extends L
  ? never
  : never;
```

现在累加器的长度为 0，而所需长度为 2，条件不成立。这时就递归调用自身，同时向累加器中加入一个元素，直到累加器的长度达到要求：

```typescript
type Tuple<L extends number, A extends never[] = []> = A["length"] extends L
  ? never
  : Tuple<L, [...A, never]>;
```

一旦累加器达到所需长度，条件类型成立，就可以返回它：

```typescript
type Tuple<L extends number, A extends never[] = []> = A["length"] extends L
  ? A
  : Tuple<L, [...A, never]>;
```

这个类型用起来很简单。例如，传入 5 作为元组长度，就会得到 5 个 never：

```typescript
type R0 = Tuple<5>;
// R0 is [never, never, never, never, never]
```

现在我们有了一个能创建所需长度、并以 `never` 类型填充的元组的类型。回到挑战本身。

有两个参数：下界（L）和上界（H），分别指定范围的最小值和最大值：

```typescript
type NumberRange<L, H> = any;
```

创建一个长度为 `L`、以 `never` 填充的元组，就得到了 0-L 的范围，默认放入另一个累加器 `A`：

```typescript
type NumberRange<
  L extends number,
  H extends number,
  A extends number[] = Tuple<L>,
> = any;
```

现在位于位置 `L`，需要开始用真正的数字填充元组，稍后会用它们组成联合类型。由于元组中的值与其索引一致，可以直接把 `length` 属性当作值：

```typescript
type NumberRange<
  L extends number,
  H extends number,
  A extends number[] = Tuple<L>,
> = [...A, A["length"]];
```

于是，`L` 之前都是 `never`，从 `L` 开始则是真正的数字。需要递归地重复这一过程，直到位置 `H`。因此检查累加器的长度是否等于 `H`，如果不等，就继续递归：

```typescript
type NumberRange<
  L extends number,
  H extends number,
  A extends number[] = Tuple<L>,
> = A["length"] extends H ? never : NumberRange<L, H, [...A, A["length"]]>;
```

至此，我们有了一个元组：到位置 `L` 为止是 `never` 类型，到位置 `H` 为止是真正的数字。剩下的就是在长度等于 `H` 时返回构造好的累加器：

```typescript
type NumberRange<
  L extends number,
  H extends number,
  A extends number[] = Tuple<L>,
> = A["length"] extends H ? A : NumberRange<L, H, [...A, A["length"]]>;
```

不过，累加器中没有包含最后一项。所以还要把 `length` 的值也加入元组：

```typescript
type NumberRange<
  L extends number,
  H extends number,
  A extends number[] = Tuple<L>,
> = A["length"] extends H
  ? [...A, A["length"]]
  : NumberRange<L, H, [...A, A["length"]]>;
```

现在有了所需的元组。它在 `0` 到 `L` 的范围内是 `never` 类型，在 `L` 到 `H` 的范围内是数字。`never` 类型在联合类型中会被忽略，所以不用管它。最后只需用 `number` 类型进行查找，得到联合类型：

```typescript
type NumberRange<
  L extends number,
  H extends number,
  A extends number[] = Tuple<L>,
> = A["length"] extends H
  ? [...A, A["length"]][number]
  : NumberRange<L, H, [...A, A["length"]]>;
```

完整解法，包括类型 `Tuple`：

```typescript
type Tuple<L extends number, A extends never[] = []> = A["length"] extends L
  ? A
  : Tuple<L, [...A, never]>;

type NumberRange<
  L extends number,
  H extends number,
  A extends number[] = Tuple<L>,
> = A["length"] extends H
  ? [...A, A["length"]][number]
  : NumberRange<L, H, [...A, A["length"]]>;
```

我知道，一开始很难全部理解。慢慢来，多读几遍，跟着代码走，很快你就会明白。

## 参考

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Generic Constraints](https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-constraints)
- [Indexed Access Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)

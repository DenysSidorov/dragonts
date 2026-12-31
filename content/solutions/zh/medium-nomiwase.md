---
id: 4260
title: AllCombinations
lang: zh
level: medium
tags: union
origin: ghaiklor
---

## 挑战

实现类型 ```AllCombinations<S>```，返回所有字符串组合，每个组合中 ```S``` 的每个字符最多使用一次。

例如：

```ts
type AllCombinations_ABC = AllCombinations<'ABC'>;
// should be '' | 'A' | 'B' | 'C' | 'AB' | 'AC' | 'BA' | 'BC' | 'CA' | 'CB' | 'ABC' | 'ACB' | 'BAC' | 'BCA' | 'CAB' | 'CBA'
```

## 解答

我花了一些时间，也参考了别人的提示才解出这道题。它在某些地方相当有挑战性。我会尽量循序渐进地解释，但不能保证每一处都讲得清楚，抱歉。欢迎在评论中讨论，并提供你的解释和解法，谢谢！

我们需要构造字母的各种组合。首先想到的是使用字符的联合类型，这样就能在映射类型中枚举它们。要从字符串得到字符的联合类型，可以参考这里的另一个解法 [StringToUnion](./medium-string-to-union.md)。这里不再深入细节。如果有不清楚的地方，请查看 [StringToUnion](./medium-string-to-union.md) 的解法。

好，下面的类型可以从字符串得到字符的联合类型：

```typescript
type StringToUnion<S> = S extends `${infer C}${infer R}`
  ? C | StringToUnion<R>
  : never;

type R0 = StringToUnion<"ABCD">;
// type R0 = "A" | "B" | "C" | "D"
```

简单来说，我们把字符串拆分为第一个字符和剩余部分。第一个字符成为联合类型的一员，剩余部分则递归地进入同一个类型。这样就得到了字符的联合类型，正是我们需要的。

有了字符的联合类型，枚举它们就容易多了。先从需要实现的空白类型开始：

```typescript
type AllCombinations<S> = any;
```

这里，类型参数 `S` 保存我们要处理的字符串。再添加一个类型参数来保存字符的联合类型，称为 `U`：

```typescript
type AllCombinations<S, U = StringToUnion<S>> = any;
```

这样，当以 `S` 中的字符串调用我们的类型时，类型参数 `U` 就会被填充为 `S` 中字符的联合类型。来看看实际效果：

```typescript
type R0 = AllCombinations<"ABCD">;
// type S = 'ABCD'
// type U = 'A' | 'B' | 'C' | 'D'
```

要创建一个组合，需要从联合类型中取出一个字符，并在其后附加其他组合，直到没有剩余字符为止。因此，先用条件类型检查联合类型是否为空。还记得吗，`StringToUnion` 类型在没有字符时会返回 `never`。所以这里检查的实际上是 `never` 类型：

```typescript
type AllCombinations<S, U = StringToUnion<S>> = U extends never ? never : never;
```

如果联合类型为空，说明没有剩余字符，可以返回空字符串：

```typescript
type AllCombinations<S, U = StringToUnion<S>> = U extends never ? "" : never;
```

否则，需要从联合类型中取出一个字符以及其余的字符。用分布式的映射类型可以轻松做到。但为了不让你一下子接触太多，先添加一个只返回该字符的映射类型：

```typescript
type AllCombinations<S, U = StringToUnion<S>> = U extends never
  ? ""
  : { [C in U]: C };
```

有了这个类型，就得到一个键和值都是字符串中字符的对象类型。例如：

```typescript
type R0 = AllCombinations<"ABCD">;
// type R0 = { A: "A"; } | { B: "B"; } | { C: "C"; } | { D: "D"; }
```

编译器报错：“Type 'U' is not assignable to type 'string | number | symbol'”。给类型参数 `U` 添加泛型约束即可解决：

```typescript
type AllCombinations<S, U extends string = StringToUnion<S>> = U extends never
  ? ""
  : { [C in U]: C };
```

现在每个字符都有了对应的属性，可以开始把单个字符替换为组合。也就是说，值不再是 `C`，而应是以 `C` 开头、后接其他组合的字符串：

```typescript
type AllCombinations<S, U extends string = StringToUnion<S>> = U extends never
  ? ""
  : { [C in U]: `${C}${AllCombinations<never, never>}` };
```

不过，在递归调用 `AllCombinations` 类型时，我放了两个 `never` 类型作为参数。来想想应该在那里放什么。

第一个类型参数 `S` 用作输入字符串，在这一步我们并不关心它，因为已经有了其字符的联合类型。第二个类型参数是需要处理的字符。其中一个（`C`）已经就位，所以需要传入除它之外的其余字符。因此从联合类型中排除 `C`：

```typescript
type AllCombinations<S, U extends string = StringToUnion<S>> = U extends never
  ? ""
  : { [C in U]: `${C}${AllCombinations<never, Exclude<U, C>>}` };
```

由于 `U` 是联合类型，在与 `never` 类型比较时，需要确保条件类型不会对它进行分配。为此，用方括号把它们包起来。否则就无法检查类型是否为 `never`。另一个解法对此有更详细的说明：[IsNever](./medium-isnever.md)。

```typescript
type AllCombinations<S, U extends string = StringToUnion<S>> = [U] extends [
  never,
]
  ? ""
  : { [C in U]: `${C}${AllCombinations<never, Exclude<U, C>>}` };
```

至此，我们得到了以对象形式表示的字符组合。要把它们转换回联合类型，可以对该对象类型使用索引访问类型，取出 `U` 中各个键对应的内容：

```typescript
type AllCombinations<S, U extends string = StringToUnion<S>> = [U] extends [
  never,
]
  ? ""
  : { [C in U]: `${C}${AllCombinations<never, Exclude<U, C>>}` }[U];
```

这样得到的不是键值形式的对象，而是对象所有值的联合类型，也就是我们要的组合。

拼图的最后一块是把空字符串加入联合类型：

```typescript
type AllCombinations<S, U extends string = StringToUnion<S>> = [U] extends [
  never,
]
  ? ""
  : "" | { [C in U]: `${C}${AllCombinations<never, Exclude<U, C>>}` }[U];
```

包含两个类型的完整解法如下：

```typescript
type StringToUnion<S> = S extends `${infer C}${infer R}`
  ? C | StringToUnion<R>
  : never;

type AllCombinations<S, U extends string = StringToUnion<S>> = [U] extends [
  never,
]
  ? ""
  : "" | { [C in U]: `${C}${AllCombinations<never, Exclude<U, C>>}` }[U];
```

## 参考

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Generic Constraints](https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-constraints)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Distributive Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#distributive-conditional-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/2/template-literal-types.html)
- [Union Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#union-types)
- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)

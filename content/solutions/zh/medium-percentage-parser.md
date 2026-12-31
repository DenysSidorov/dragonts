---
id: 1978
title: Percentage Parser
lang: zh
level: medium
tags: parser
origin: ghaiklor
---

## 挑战

实现类型 PercentageParser<T extends string>。根据规则 `/^(\+|\-)?(\d*)?(\%)?$/` 匹配类型 T。

匹配的结果由三部分组成，分别是：[`正负号`, `数字`, `单位`]，如果没有匹配，则默认是空字符串。

例如：

```ts
type PString1 = ''
type PString2 = '+85%'
type PString3 = '-85%'
type PString4 = '85%'
type PString5 = '85'

type R1 = PercentageParser<PString1> // expected ['', '', '']
type R2 = PercentageParser<PString2> // expected ["+", "85", "%"]
type R3 = PercentageParser<PString3> // expected ["-", "85", "%"]
type R4 = PercentageParser<PString4> // expected ["", "85", "%"]
type R5 = PercentageParser<PString5> // expected ["", "85", ""]
```

## 解答

解析东西是一件非常有趣的任务（对我个人而言）。不过这里只有类型系统可用，能做的并不多。所以做不出能流传后世的绝妙解法，但也足够像样。

需要从字符串中解析出三个部分：正负号、数字和百分号。为了简化解法，把任务拆成三个独立的类型。第一个类型从字符串中解析正负号，第二个返回数字，第三个返回百分号。

先从正负号开始。需要检查字符串的第一个字符是加号还是减号。为此，需要推断出第一个字符：

```typescript
type ParseSign<T extends string> = T extends `${infer S}${any}` ? never : never;
```

类型参数 `S` 中有了第一个字符，就可以检查它是否为加号或减号。如果是，就返回 `S`，也就是刚推断出的符号。其他情况一律返回空字符串，表示没有加号或减号：

```typescript
type ParseSign<T extends string> = T extends `${infer S}${any}`
  ? S extends "+" | "-"
    ? S
    : ""
  : "";
```

这样就得到了一个类型，如果字符串中有正负号就返回它。现在可以对百分号做同样的处理。

检查传入的字符串末尾是否有百分号：

```typescript
type ParsePercent<T extends string> = T extends `${any}%` ? never : never;
```

如果有百分号，那么……就返回百分号，否则返回空字符串。就这么简单。

```typescript
type ParsePercent<T extends string> = T extends `${any}%` ? "%" : "";
```

有了两个负责获取符号的解析器，就可以开始考虑数字本身了。需要推断出两个符号之间的字符串部分。问题在于，这些符号都是可选的。

要支持可选字符，需要重复之前检查字符的逻辑。为什么？因为如果不去掉这些符号，它们就会出现在数字中，而我们不需要它们。只有当符号存在时，才需要把它们去掉。

不过很幸运，之前的解析器中已经实现了这一点。只需把它们组合起来，并推断出数字：

```typescript
type ParseNumber<T extends string> =
  T extends `${ParseSign<T>}${infer N}${ParsePercent<T>}` ? never : never;
```

看出发生了什么吗？首先解析正负号，如果存在，就会得到一个符号字符，作为模板字面量类型的一部分。于是推断出的部分就不含符号了。百分号也是如此。如果百分号存在，它会成为模板字面量类型的一部分，而不是推断部分。

这样就只剩下数字了，它由 `infer` 关键字推断得到。现在返回它：

```typescript
type ParseNumber<T extends string> =
  T extends `${ParseSign<T>}${infer N}${ParsePercent<T>}` ? N : "";
```

我敢说你已经知道如何把它们组合起来了。正如挑战描述所说，需要返回一个包含三个元素的元组。那就这么做，用我们的类型来填充：

```typescript
type PercentageParser<A extends string> = [
  ParseSign<A>,
  ParseNumber<A>,
  ParsePercent<A>,
];
```

恭喜！我们用类型系统实现了一个简单的解析器。

## 参考

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)

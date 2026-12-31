---
id: 3192
title: Reverse
lang: zh
level: medium
tags: tuple
origin: ghaiklor
---

## 挑战

实现类型版本的数组反转 ```Array.reverse```

例如：

```typescript
type a = Reverse<['a', 'b']> // ['b', 'a']
type b = Reverse<['a', 'b', 'c']> // ['c', 'b', 'a']
```

## 解答

反转元组比看上去要简单。需要取出元组的最后一个元素，放到另一个元组的开头。递归地继续这一操作，最终就得到反转后的元组。

从初始类型开始，稍后再填入实现：

```typescript
type Reverse<T> = any;
```

如前所述，需要得到元组的最后一个元素和其余部分。为此，在条件类型中使用推断：

```typescript
type Reverse<T> = T extends [...infer H, infer T] ? never : never;
```

注意元组第一部分中的展开运算符。这种写法的意思是：“TypeScript，请给我们除最后一个元素之外的整个元组，并把最后一个元素赋给类型参数 `T`”。有了元组的最后一个元素，就可以创建一个新元组，把 `T` 放进去：

```typescript
type Reverse<T> = T extends [...infer H, infer T] ? [T] : never;
```

这样，最后一个元素就放到了第一位。但还需要对元组中的其他元素执行同样的操作。再次递归调用 `Reverse` 就能轻松做到：

```typescript
type Reverse<T> = T extends [...infer H, infer T] ? [T, Reverse<H>] : never;
```

但调用 `Reverse` 会得到嵌套在元组中的元组，调用得越多，嵌套越深。这不是我们想要的，我们需要的是扁平的元组。对 `Reverse` 类型的结果使用展开运算符，就能把它变扁平：

```typescript
type Reverse<T> = T extends [...infer H, infer T] ? [T, ...Reverse<H>] : never;
```

如果类型参数 `T` 与头部加尾部的模式不匹配呢？这时返回空元组，以免破坏展开：

```typescript
type Reverse<T> = T extends [...infer H, infer T] ? [T, ...Reverse<H>] : [];
```

## 参考

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)

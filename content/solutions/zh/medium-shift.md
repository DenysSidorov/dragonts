---
id: 3062
title: Shift
lang: zh
level: medium
tags: array
origin: ghaiklor
---

## 挑战

实现 ```Array.shift``` 的类型版本

例如

```typescript
type Result = Shift<[3, 2, 1]> // [2, 1]
```

## 解答

又一个专注于操作元组的挑战。这次需要把元组开头的元素与“其余”部分（尾部）分开。从初始类型开始：

```typescript
type Shift<T> = any;
```

要得到元组的第一个元素和其余部分，可以在条件类型中使用推断：

```typescript
type Shift<T> = T extends [infer _, ...infer T] ? never : never;
```

第一个元素命名为 `_`，因为我们不关心它。我们关心的是元组的其余部分，它正是移除第一个元素后的元组。所以从条件类型的 true 分支返回它：

```typescript
type Shift<T> = T extends [infer _, ...infer T] ? T : never;
```

当类型参数 `T` 与头部加尾部的模式不匹配时，返回空元组，因为没有什么可移除的：

```typescript
type Shift<T> = T extends [infer _, ...infer T] ? T : [];
```

## 参考

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)

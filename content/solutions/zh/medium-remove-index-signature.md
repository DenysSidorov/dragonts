---
id: 1367
title: Remove Index Signature
lang: zh
level: medium
tags: object-keys
origin: ghaiklor
---

## 挑战

实现 `RemoveIndexSignature<T>`，从对象类型中排除索引签名。

例如：

```ts
type Foo = {
  [key: string]: any
  foo(): void
}

type A = RemoveIndexSignature<Foo> // expected { foo(): void }
```

## 解答

这里要处理的是对象。我敢说之后会用到映射类型。不过现在，先深入题目描述，弄清要求。

题目要求从对象类型中移除索引签名。它们长什么样呢？可以用 `keyof` 运算符看一看。

例如，有一个类型“Bar”，对它使用 `keyof` 会得到：

```typescript
type Bar = { [key: number]: any; bar(): void }; // number | “bar”
```

有意思，原来对象上的普通键都表示为字符串类型字面量，而索引签名只是 `number` 或 `string` 这样的类型。

这让我想到，需要过滤掉所有不是类型字面量的键。但怎样检查一个类型是否为类型字面量呢？可以利用集合的性质，检查某个集合是否为另一个集合的子集。例如，类型字面量“foo”满足 extends string，但反过来不成立，“foo”太窄，无法涵盖 string。

```typescript
"foo" extends string // true
string extends "foo" // false
```

利用这一点创建一个类型，过滤掉 string 和 number，只留下类型字面量。首先检查 `string` 的情况：

```typescript
type TypeLiteralOnly<T> = string extends T ? never : never;
```

如果 `T` 是 `string`，条件计算为 `true`。得到 `string` 时该怎么办？返回 `never` 类型来跳过它。否则，对 `number` 类型做同样的检查：

```typescript
type TypeLiteralOnly<T> = string extends T
  ? never
  : number extends T
  ? never
  : never;
```

如果 `T` 既不是 `string` 也不是 `number` 呢？那就是类型字面量，所以把它返回给调用者：

```typescript
type TypeLiteralOnly<T> = string extends T
  ? never
  : number extends T
  ? never
  : T;
```

现在有了一个包装类型，它能过滤掉索引签名，只返回类型字面量。怎样把它应用到每个键上呢？使用映射类型！

首先，创建该类型的副本：

```typescript
type RemoveIndexSignature<T> = { [P in keyof T]: T[P] };
```

在遍历键时，可以用我们的包装类型对它们进行重映射。对每个键调用 `TypeLiteralOnly`：

```typescript
type RemoveIndexSignature<T> = { [P in keyof T as TypeLiteralOnly<P>]: T[P] };
```

这样，遍历键时就会过滤掉索引签名，只留下类型字面量。

```typescript
type TypeLiteralOnly<T> = string extends T
  ? never
  : number extends T
  ? never
  : T;
type RemoveIndexSignature<T> = { [P in keyof T as TypeLiteralOnly<P>]: T[P] };
```

## 参考

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Key remapping via as](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html#key-remapping-via-as)

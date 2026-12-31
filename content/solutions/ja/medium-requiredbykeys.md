---
id: 2759
title: RequiredByKeys
lang: ja
level: medium
tags: object-keys
origin: ghaiklor
---

## 課題

2 つの型引数 `T` と `K` を取るジェネリック型 `RequiredByKeys<T,  K>` を実装してください。

`K` は、`T` のプロパティのうち必須にするものを指定します。`K` が指定されない場合は、通常の `Required<T>` と同じように、すべてのプロパティを必須にします。

例

```typescript
interface User {
  name?: string
  age?: number
  address?: string
}

type UserRequiredName = RequiredByKeys<User, 'name'> // { name: string; age?: number; address?: string }

```

## 解答

この課題は、`K` に存在するすべてのプロパティを必須にするよう求めています。まず、それらのプロパティをすべて取り出しましょう。

```ts
type RequiredProperties<T, K> = {
  [P in keyof T as P extends K ? P : never]-?: T[P];
};
```

上の式で `-?` を使っていることに注目してください。これは[マッピング修飾子](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html#mapping-modifiers)と呼ばれるものです。どのプロパティにも省略可能の修飾子 `?` を付けたくないことを TypeScript に伝えます。

**必須**のプロパティがそろったので、次に、手を加えずに残すプロパティをすべて取り出しましょう。`K` に存在しないプロパティの集合です。

```ts
type MyOmit<F, S> = { [P in keyof F as P extends S ? never : P]: F[P] };

type EverythingFromTExceptK<T, K> = MyOmit<T, K>;
```

解答の 2 つの部分がそろったので、1 つの型にマージしましょう。

```ts
type MyMerge<T> = { [P in keyof T]: T[P] };

type RequiredByKeys<T, K = keyof T> = MyMerge<
  RequiredProperties<T, K> & EverythingFromTExceptK<T, K>
>;
```

## 参考

- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Mapping Modifier](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html#mapping-modifiers)

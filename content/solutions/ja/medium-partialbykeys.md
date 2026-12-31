---
id: 2757
title: PartialByKeys
lang: ja
level: medium
tags: object-keys union
origin: ghaiklor
---

## 課題

2 つの型引数 `T` と `K` を取るジェネリック型 `PartialByKeys<T, K>` を実装してください。

`K` は、`T` のプロパティのうち省略可能にするものを指定します。`K` が指定されない場合は、通常の `Partial<T>` と同じように、すべてのプロパティを省略可能にします。

例

```typescript
interface User {
  name: string
  age: number
  address: string
}

type UserPartialName = PartialByKeys<User, 'name'> // { name?:string; age:number; address:string }
```

## 解答

では、課題を 3 つの部分に分けましょう。

- `T` のプロパティのうち `K` に存在するものをすべて取り出し、省略可能にする。
- `T` のプロパティのうち `K` に存在しないものをすべて取り出し、そのまま残す。
- 上の 2 つの型をマージして答えを得る。

では、`K` を除くすべてのプロパティを `T` から選んで新しい型を作るには、どうすればよいでしょうか？

そのとおりです。TypeScript が提供する `Omit` ユーティリティ型を使うか、独自の Omit 補助型を作ればよいのです。

```typescript
type MyOmit<F, S> = { [P in keyof F as P extends S ? never : P]: F[P] };
type EverythingFromTExceptK<T, K> = MyOmit<T, K>;
```

次に、`K` のプロパティのうち `T` に存在するものをすべて取り出し、省略可能にしましょう。[Mapped 型](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)を使えば実現できます。

```typescript
type OptionalProperties<T, K> = {
  [P in keyof T as P extends K ? P : never]?: T[P];
};
```

素晴らしいですよね？ 解答の 2 つの部分がそろったので、マージしましょう。

```typescript
type PartialByKeys<T, K = keyof T> = OptionalProperties<T, K> &
  EverythingFromTExceptK<T, K>;
```

これでもまだ問題は解決していません。生成された型をよく見ると、`PartialByKeys` は `{...properties} & {...some other properties}` を出力していることがわかります。最終的な答えを得るには、2 つの型を 1 つの型にマージする必要があります。

```typescript
type MyMerge<T> = { [P in keyof T]: T[P] };
type PartialByKeys<T, K = keyof T> = MyMerge<
  OptionalProperties<T, K> & EverythingFromTExceptK<T, K>
>;
```

## 参考

- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)

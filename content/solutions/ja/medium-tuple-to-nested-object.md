---
id: 3188
title: Tuple to Nested Object
lang: ja
level: medium
tags: array
origin: ghaiklor
---

## 課題

文字列型だけを含むタプル型 ```T``` と型 ```U``` が与えられたとき、オブジェクトを再帰的に構築してください。

```typescript
type a = TupleToNestedObject<['a'], string> // {a: string}
type b = TupleToNestedObject<['a', 'b'], number> // {a: {b: number}}
type c = TupleToNestedObject<[], boolean> // boolean. if the tuple is empty, just return the U type
```

## 解答

まず、タプルの内容を推論しながら走査しましょう。

```ts
type TupleToNestedObject<T, U> = T extends [infer F, ...infer R]
  ? never
  : never;
```

`T` が空の場合はどうでしょうか？ その場合は、型 `U` をそのまま返します。

```ts
type TupleToNestedObject<T, U> = T extends [infer F, ...infer R] ? never : U;
```

`object` のキーは `string` 型にしかなれないので、`F` が文字列かどうかを確認する必要があります。

```ts
type TupleToNestedObject<T, U> = T extends [infer F, ...infer R]
  ? F extends string
    ? never
    : never
  : U;
```

`F` が `string` 型であれば、`object` を作り、残りのタプルを再帰的に走査します。こうしてタプル全体を走査し、ネストしたオブジェクトを作っていき、タプルの最後の要素に達したら、その型として `U` を返すだけです。

```ts
type TupleToNestedObject<T, U> = T extends [infer F, ...infer R]
  ? F extends string
    ? { [P in F]: TupleToNestedObject<R, U> }
    : never
  : U;
```

## 参考

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)

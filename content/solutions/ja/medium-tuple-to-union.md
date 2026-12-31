---
id: 10
title: Tuple to Union
lang: ja
level: medium
tags: infer tuple union
origin: ghaiklor
---

## 課題

タプルの値からユニオン型を生成する`TupleToUnion<T>`を実装します。

例えば

```ts
type Arr = ['1', '2', '3']

type Test = TupleToUnion<Arr> // expected to be '1' | '2' | '3'
```

## 解答

配列からすべての要素を取り出し、ユニオンに変換する必要があります。幸い、TypeScript の型システムにはすでにその機能があります。[Lookup 型](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-2-1.html#keyof-and-lookup-types)です。

`T[number]` という構文を使えば、`T` のすべての要素のユニオンを取得できます:

```ts
type TupleToUnion<T> = T[number];
```

しかし、「Type ‘number’ cannot be used to index type ‘T’」というエラーが出ます。`T` がインデックスでアクセスできる配列であることをコンパイラーに伝える制約がないからです。`extends unknown[]` を加えて修正しましょう:

```ts
type TupleToUnion<T extends unknown[]> = T[number];
```

## 参考

- [Lookup Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-2-1.html#keyof-and-lookup-types)

---
id: 27958
title: CheckRepeatedTuple
lang: ja
level: medium
tags: array
origin: ghaiklor
---

## 課題

型 `T` に重複するメンバーが含まれるかどうかを返す型 `CheckRepeatedChars<T>` を実装してください

例:

```ts
type CheckRepeatedTuple<[1, 2, 3]>   // false
type CheckRepeatedTuple<[1, 2, 1]>   // true
```

## 解答

この課題の要点は、タプルに重複する要素があるかどうかを確認することです。要素を 1 つずつ取り出し、重複していないかを調べる必要があります。

最初の要素を推論し、それがタプルの残りに存在するかを確認すれば実現できます。最初の要素 `F` を推論し、それがユニオン `Rest[number]` を extends しているかを確認します。

```ts
type CheckRepeatedTuple<T extends unknown[]> = T extends [
  infer F,
  ...infer Rest,
]
  ? F extends Rest[number]
    ? true
    : false
  : false;
```

最初の要素 `F` が `Rest[number]` に存在すれば、重複しているので `true` を返します。存在しなければ、タプルの残り `Rest` で `CheckRepeatedTuple` を再帰的に呼び出し、渡されたタプルの最初の要素を推論する処理を繰り返します。

```ts
type CheckRepeatedTuple<T extends unknown[]> = T extends [
  infer F,
  ...infer Rest,
]
  ? F extends Rest[number]
    ? true
    : CheckRepeatedTuple<Rest>
  : false;
```

## 参考

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)

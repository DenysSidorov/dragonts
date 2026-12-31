---
id: 25170
title: Replace First
lang: ja
level: medium
tags: infer array
origin: ghaiklor
---

## 課題

タプル T の中で最初に現れる S を R に置き換える型 ReplaceFirst<T, S, R> を実装してください。T に S が存在しない場合、結果は T になります。

## 解答

面白い課題です。順を追って説明します。

まず `T` を分割して、リストの最初の要素と残りを推論し、それが置き換えたい `S` を `extends` しているかを確認します。探している要素がリストの先頭で見つかったら、それを `First` と呼び、`[First, ...Rest]` を返します。

```typescript
type ReplaceFirst<T extends readonly unknown[], S, R> =
  T extends [infer FI, ...infer Rest] ?
     FI extends S ? [R, ...Rest] : T
```

この解答は先頭の一致を置き換えますが、探している要素が途中や末尾にある場合はどうでしょうか？ すべての要素を再帰的に調べる必要があります。先頭に要素が見つからなければ、もう一方の分岐に進んで再帰呼び出しを行い、`ReplaceFirst` に `Rest, S, R` を渡して、一致する要素が見つかるまで 1 つずつ確認します。

```typescript
type ReplaceFirst<T extends readonly unknown[], S, R> = T extends [
  infer FI,
  ...infer Rest,
]
  ? FI extends S
    ? [R, ...Rest]
    : [FI, ...ReplaceFirst<Rest, S, R>]
  : T;
```

## 参考

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)

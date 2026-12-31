---
id: 5317
title: LastIndexOf
lang: ja
level: medium
tags: array
origin: ghaiklor
---

## 課題

`Array.lastIndexOf` の型バージョンを実装してください。`LastIndexOf<T, U>` は配列 `T` と任意の `U` を受け取り、配列 `T` の中で最後の `U` のインデックスを返します

例:

```typescript
type Res1 = LastIndexOf<[1, 2, 3, 2, 1], 2> // 3
type Res2 = LastIndexOf<[0, 0, 0], 2> // -1
```

## 解答

タプルの中で最後のインデックスを見つけるには、要素が見つかるまで右から順に調べればよいのです。一致したら、その位置を取得します。とても簡単そうですね。始めましょう。

いつものように、空の型から始めます:

```typescript
type LastIndexOf<T, U> = any;
```

この型には 2 つの型パラメータ `T` と `U` があり、`T` はタプル、`U` は探している要素です。タプルの 2 つの部分を推論する Conditional 型から始めましょう。一方は最後の要素（`I`）、もう一方は残り（`R`）です:

```typescript
type LastIndexOf<T, U> = T extends [...infer R, infer I] ? never : never;
```

右端の要素を取得したら、探している要素と等しいかどうかを確認できます。そのための組み込み型 `Equal` があります:

```typescript
type LastIndexOf<T, U> = T extends [...infer R, infer I]
  ? Equal<I, U> extends true
    ? never
    : never
  : never;
```

一致したらどうなるでしょうか？ 要素が見つかったということですが、インデックスはいくつでしょうか？ 一致した要素のインデックスは、左側に残った部分の長さと同じですよね？ ですから、残りの長さをインデックスとして使えます:

```typescript
type LastIndexOf<T, U> = T extends [...infer R, infer I]
  ? Equal<I, U> extends true
    ? R["length"]
    : never
  : never;
```

一致しない場合は、再帰的にインデックスを探し続けます:

```typescript
type LastIndexOf<T, U> = T extends [...infer R, infer I]
  ? Equal<I, U> extends true
    ? R["length"]
    : LastIndexOf<R, U>
  : never;
```

最後に、一致するものがまったく見つからなければ、答えとして `-1` を返します:

```typescript
type LastIndexOf<T, U> = T extends [...infer R, infer I]
  ? Equal<I, U> extends true
    ? R["length"]
    : LastIndexOf<R, U>
  : -1;
```

## 参考

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Indexed Access Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)

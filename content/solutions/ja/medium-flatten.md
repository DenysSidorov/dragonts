---
id: 459
title: Flatten
lang: ja
level: medium
tags: array
origin: ghaiklor
---

## 課題

この課題では、受け取った配列をフラット化した型を出力する型を書く必要があります。

例えば:

```ts
type flatten = Flatten<[1, 2, [3, 4], [[[5]]]> // [1, 2, 3, 4, 5]
```

## 解答

この課題の基本ケースは空の配列です。空の配列を受け取ったら、空の配列を返します。そもそもすでに平坦だからです。そうでなければ `T` 自体を返します:

```typescript
type Flatten<T> = T extends [] ? [] : T;
```

しかし、`T` が空の配列でない場合は、要素を持つ配列か、要素そのもののどちらかです。要素を持つ配列の場合はどうすればよいでしょうか？ そこから 1 つの要素と残りを推論する必要があります。ひとまず、推論したものをそのまま返します:

```typescript
type Flatten<T> = T extends []
  ? []
  : T extends [infer H, ...infer T]
  ? [H, T]
  : [T];
```

なお、要素を持つ配列でない場合にも注目してください。それはそもそも配列ではないということなので、要素そのものとして扱い、タプルで包んで返します。

配列の先頭と残りがわかったので、推論した要素を渡して `Flatten` を何度も再帰的に呼び出せます。こうして、配列でなくなるまで要素を平坦化し、最後に要素自体 `[T]` を返します:

```typescript
type Flatten<T> = T extends []
  ? []
  : T extends [infer H, ...infer T]
  ? [...Flatten<H>, ...Flatten<T>]
  : [T];
```

## 参考

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)

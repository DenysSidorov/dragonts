---
id: 16
title: Pop
lang: ja
level: medium
tags: array
origin: ghaiklor
---

## 課題

> この課題ではTypeScript 4.0が推奨されます

配列 `T` を受け取り、最後の要素を除いた配列を返す汎用的な `Pop<T>` を実装してください。

例えば

```ts
type arr1 = ['a', 'b', 'c', 'd']
type arr2 = [3, 2, 1]

type re1 = Pop<arr1> // expected to be ['a', 'b', 'c']
type re2 = Pop<arr2> // expected to be [3, 2]
```

**おまけ**: 同様に `Shift`、 `Push`、 `Unshift` も実装できますか？

## 解答

配列を 2 つの部分に分割する必要があります。先頭から最後の要素の手前までと、最後の要素自体です。その後、最後の要素を捨てて、もう一方を返します。

そのためには、[Variadic Tuple 型](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)を使えます。[Conditional 型での型推論](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)と組み合わせると、必要な部分を推論できます:

```ts
type Pop<T extends any[]> = T extends [...infer H, infer T] ? H : never;
```

`T` が、2 つの部分に分割できる配列の型に代入できる場合は、最後の要素を除くすべてを返し、そうでなければ `never` を返します。

## 参考

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)

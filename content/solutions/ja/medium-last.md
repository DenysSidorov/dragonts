---
id: 15
title: Last of Array
lang: ja
level: medium
tags: array
origin: ghaiklor
---

## 課題

> この課題ではTypeScript 4.0が推奨されます

配列 `T` を受け取り、その最後の要素の型を返す汎用的な `Last<T>` を実装してください。

例えば

```ts
type arr1 = ['a', 'b', 'c']
type arr2 = [3, 2, 1]

type tail1 = Last<arr1> // expected to be 'c'
type tail2 = Last<arr2> // expected to be 1
```

## 解答

配列の最後の要素を取得するには、先頭から最後の要素が見つかるまで、すべての要素を取り出す必要があります。これは [Variadic Tuple 型](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)を使うヒントです。配列があり、その要素を扱う必要があるからです。

Variadic Tuple 型を知っていれば、解答は明らかです。先頭側には何でも取り、それに加えて最後の要素を取ります。[Conditional 型での型推論](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)と組み合わせれば、最後の要素を簡単に推論できます:

```ts
type Last<T extends any[]> = T extends [...infer X, infer L] ? L : never;
```

## 参考

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)

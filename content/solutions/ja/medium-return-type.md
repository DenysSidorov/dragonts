---
id: 2
title: Get Return Type
lang: ja
level: medium
tags: infer built-in
origin: ghaiklor
---

## 課題

組み込みの型ユーティリティ`ReturnType<T>`を使用せず、`T`の戻り値の型を取得する型を実装します。

例えば

```ts
const fn = (v: boolean) => {
  if (v)
    return 1
  else
    return 2
}

type a = MyReturnType<typeof fn> // should be "1 | 2"
```

## 解答

[Conditional 型での型推論](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)は、そこにどんな型が入るかわからないときに使う、というのが目安です。まさにこの課題のケースです。関数の戻り値の型はわかりませんが、それを取得するよう求められています。

型システムでは `() => void` のように表される関数があります。しかし、`void` の位置に何が入るかはわかりません。そこで、それを `infer R` に置き換えましょう。これが解答への第一歩です:

```ts
type MyReturnType<T> = T extends () => infer R ? R : T;
```

型 `T` が関数に代入できる場合は、戻り値の型を推論して返し、そうでなければ `T` 自体を返します。とても簡単です。

この解答の問題は、パラメータを持つ関数を渡すと、`() => infer R` という型に代入できないことです。

どんなパラメータでも受け取れ、それを気にしないことを示すために、`...args: any[]` を加えましょう:

```ts
type MyReturnType<T> = T extends (...args: any[]) => infer R ? R : T;
```

## 参考

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)

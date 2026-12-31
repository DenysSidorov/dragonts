---
id: 191
title: Append Argument
lang: ja
level: medium
tags: arguments
origin: ghaiklor
---

## 課題

与えられた関数型 `Fn` と任意の型 `A` に対して、第一引数に `Fn` を取り、第二引数に `A` を取り、`Fn` の引数に `A` を追加した関数型 `G` を生成します。

例えば、

```typescript
type Fn = (a: number, b: string) => number

type Result = AppendArgument<Fn, boolean> 
// expected be (a: number, b: string, x: boolean) => number
```

> この質問は、[@maciejsikora](https://github.com/maciejsikora) による[元の記事](https://dev.to/macsikora/advanced-typescript-exercises-question-4-495c)から移植されました。

## 解答

面白い課題です！ 型推論、Variadic Tuple 型、Conditional 型と、興味深いものがたくさん登場します。

まず、関数のパラメータと戻り値の型を推論します。ここでは Conditional 型が役立ちます。型を推論できたら、ひとまず入力をそのまま写した独自の関数シグネチャを返します:

```ts
type AppendArgument<Fn, A> = Fn extends (args: infer P) => infer R
  ? (args: P) => R
  : never;
```

もちろん、これではまだ完成していません。なぜでしょうか？ `Fn` が、パラメータ `args` を 1 つだけ持つ関数に代入できるかを確認しているからです。実際には、パラメータが 2 つ以上あることも、1 つもないこともあります。

これを修正するには、パラメータにスプレッドを使います:

```ts
type AppendArgument<Fn, A> = Fn extends (...args: infer P) => infer R
  ? (args: P) => R
  : never;
```

これで Conditional 型の条件が真になり、型パラメータ `P`（関数のパラメータ）と型パラメータ `R`（戻り値の型）を持って「true」の分岐に入ります。必要なものは型パラメータ `P` に入っています。あとは、推論した型から新しい関数シグネチャを組み立てるだけです:

```ts
type AppendArgument<Fn, A> = Fn extends (...args: infer P) => infer R
  ? (...args: [...P]) => R
  : never;
```

入力の関数を受け取り、推論した型で新しい関数を返す型ができました。これで、求められているパラメータ `A` をパラメータのリストに追加できます:

```ts
type AppendArgument<Fn, A> = Fn extends (...args: infer P) => infer R
  ? (...args: [...P, A]) => R
  : never;
```

## 参考

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
- [Rest parameters in function type](https://www.typescriptlang.org/docs/handbook/2/functions.html#rest-parameters-and-arguments)

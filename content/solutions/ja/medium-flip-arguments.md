---
id: 3196
title: Flip Arguments
lang: ja
level: medium
tags: array
origin: ghaiklor
---

## 課題

lodash の ```_.flip``` の型バージョンを実装してください。

型 ```FlipArguments<T>``` は関数型 ```T``` を必要とし、戻り値の型は T と同じで、パラメータの順序が逆になった新しい関数型を返します。

例:

```typescript
type Flipped = FlipArguments<(arg0: string, arg1: number, arg2: boolean) => void> 
// (arg0: boolean, arg1: number, arg2: string) => void
```

## 解答

この課題の解答はとても単純です。型 `T` が関数型かどうかを確認し、そうであれば引数を反転します。

```ts
type FlipArguments<T> = T extends (...args: [...infer P]) => infer R
  ? never
  : never;
```

関数の引数を `P` に、戻り値の型を `R` に取り込んだので、引数を反転し、上の式と同じものを返しましょう。

```ts
type MyReverse<T extends unknown[]> = T extends [...infer F, infer S]
  ? [S, ...MyReverse<F>]
  : [];

type FlipArguments<T> = T extends (...args: [...infer P]) => infer R
  ? (...args: MyReverse<P>) => R
  : never;
```

## 参考

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)

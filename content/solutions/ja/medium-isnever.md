---
id: 1042
title: IsNever
lang: ja
level: medium
tags: union utils
origin: ghaiklor
---

## 課題

入力の型 `T` を受け取る型 IsNever を実装してください。型が `never` に解決される場合は `true` を、そうでなければ `false` を返してください。

例:

```ts
type A = IsNever<never> // expected to be true
type B = IsNever<undefined> // expected to be false
type C = IsNever<null> // expected to be false
type D = IsNever<[]> // expected to be false
type E = IsNever<number> // expected to be false
```

## 解答

いちばんわかりやすい解答は、Conditional 型を使って、型が `never` に代入できるかを確認することです。型 `T` を `never` に代入できれば `true` を、そうでなければ `false` を返します。

```typescript
type IsNever<T> = T extends never ? true : false;
```

残念ながら、`never` 自体のテストケースに合格しません。なぜでしょうか？

左辺がジェネリックで、それを通してユニオンが渡されると、`extends` は分配的になります。`never` は空のユニオンを表すので、`never` が*ジェネリックを通して*渡されると、`extends` の右辺には何も分配されず、全体が `never`、つまり空のユニオンに解決されます。

この分配を避けるには、`extends` の両辺を角括弧で囲みます。こうすると、`extends` の左辺はジェネリックそのものではなく、ジェネリックを含むタプルになります。

```typescript
type IsNever<T> = [T] extends [never] ? true : false;
```

回避策、ハック、正当な解決策、呼び方は何でもかまいませんが、これでテストに合格し、型が `never` かどうかを確認するジェネリック型を実装できます。

## 参考

- [never type](https://www.typescriptlang.org/docs/handbook/2/narrowing.html#the-never-type)
- [Never is the empty union](https://github.com/microsoft/TypeScript/issues/31751#issuecomment-498526919)
- [Distributive Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#distributive-conditional-types)
- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)

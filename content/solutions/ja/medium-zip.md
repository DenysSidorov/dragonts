---
id: 4471
title: Zip
lang: ja
level: medium
tags: tuple
origin: ghaiklor
---

## 課題

この課題では、型 `Zip<T, U>` を実装してください。T と U は `Tuple` でなければなりません

```ts
type exp = Zip<[1, 2], [true, false]> // expected to be [[1, true], [2, false]]
```

## 解答

課題の解答を実装するために使う、最初の型の宣言から始めましょう。型パラメータ `T` は zip する 1 つ目のタプルを、`U` は 2 つ目のタプルを受け取ります:

```typescript
type Zip<T, U> = any;
```

実装に入る前に、ここでの zip の意味を例で示します。たとえば、タプル `[1, 2]` とタプル `[true, false]` がある場合、それぞれの最初の要素を新しいタプル `[1, true]` にまとめます。次に、2 つ目の要素についても同じようにします。`[2, false]` です。最後に、これらのタプルを別のタプルに入れます。`[[1, true], [2, false]]` です。これが zip の意味です。

ご覧のとおり、タプルの最初の要素を取得できる必要があります。推論を使えば実現できます！ 1 つ目のタプル `T` から、要素（`TI`）と残り（`TT`）を推論します:

```typescript
type Zip<T, U> = T extends [infer TI, ...infer TT] ? never : never;
```

しかし、まだ考慮していないタプルがもう 1 つあります。タプル `U` についても同じように、要素（`UI`）と残り（`UT`）を推論します:

```typescript
type Zip<T, U> = T extends [infer TI, ...infer TT]
  ? U extends [infer UI, ...infer UT]
    ? never
    : never
  : never;
```

両方のタプルに要素と残りがあれば、まとめることができます。そのために、`TI` と `UI` からなるタプルを返します:

```typescript
type Zip<T, U> = T extends [infer TI, ...infer TT]
  ? U extends [infer UI, ...infer UT]
    ? [TI, UI]
    : never
  : never;
```

ここでの問題は、ほかの要素を処理していないことです。タプルが 1 つ得られるだけで終わってしまいます。これを解決するには、`Zip` をもう一度呼び出し、それぞれの残りを渡します。また、タプルのタプルが必要なことも忘れずに、もう一度角括弧で囲みます:

```typescript
type Zip<T, U> = T extends [infer TI, ...infer TT]
  ? U extends [infer UI, ...infer UT]
    ? [[TI, UI], Zip<TT, UT>]
    : never
  : never;
```

残りがなくなるまで再帰的にまとめられるのは素晴らしいことです。しかし、`Zip` 型を使うと、最終的にタプルのタプルが得られます。それが私たちのタプルのタプルの中に入ってしまいますが、これは必要ありません。展開する必要があるので、`Zip` を呼び出すときに Variadic Tuple 型を使ってタプルを展開します:

```typescript
type Zip<T, U> = T extends [infer TI, ...infer TT]
  ? U extends [infer UI, ...infer UT]
    ? [[TI, UI], ...Zip<TT, UT>]
    : never
  : never;
```

最後の疑問は、残りがなくなったらどうすればよいか、です。`never` 型を返す代わりに、空のタプルを返せばよいのです。そうすれば、スプレッドがタプルに何も加えません。

```typescript
type Zip<T, U> = T extends [infer TI, ...infer TT]
  ? U extends [infer UI, ...infer UT]
    ? [[TI, UI], ...Zip<TT, UT>]
    : []
  : [];
```

## 参考

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)

---
id: 5310
title: Join
lang: ja
level: medium
tags: array
origin: ghaiklor
---

## 課題

Array.join の型バージョンを実装してください。Join<T, U> は配列 T と、文字列または数値の U を受け取り、配列 T を U でつないで返します。

```ts
type Res = Join<["a", "p", "p", "l", "e"], "-">; // expected to be 'a-p-p-l-e'
type Res1 = Join<["Hello", "World"], " ">; // expected to be 'Hello World'
type Res2 = Join<["2", "2", "2"], 1>; // expected to be '21212'
type Res3 = Join<["o"], "u">; // expected to be 'o'
```

## 解答

一見すると、いちばん簡単な解答は、タプルの要素を順に取り出し、その内容と区切り文字からなる Template Literal 型を返すことです。

実装すべき空の型から始めましょう:

```typescript
type Join<T, U> = any;
```

タプルを順に処理する定番の方法は、最初の要素と残りを推論し、再帰することです。まず推論を加えましょう:

```typescript
type Join<T, U> = T extends [infer S, ...infer R] ? never : never;
```

ここでは、タプルの文字列（`S`）と残り（`R`）を推論しています。推論した文字列をどうすればよいでしょうか？ その後ろに、型パラメータ `U` の区切り文字を加える必要があります:

```typescript
type Join<T, U> = T extends [infer S, ...infer R] ? `${S}${U}` : never;
```

この型で、タプルの最初の要素に区切り文字を加えられます。しかし、タプルの終わりまで行う必要があるので、残りの結合を続けます:

```typescript
type Join<T, U> = T extends [infer S, ...infer R]
  ? `${S}${U}${Join<R, U>}`
  : never;
```

ただし、要素がなくなった場合が抜けています。その場合は、結果におかしなものが混ざらないように、空文字列を返します:

```typescript
type Join<T, U> = T extends [infer S, ...infer R]
  ? `${S}${U}${Join<R, U>}`
  : "";
```

動きそうな解答に見えますが、コンパイラーのエラーが出ています。まずはそれを修正しましょう。最初のエラーは「Type 'S' is not assignable to type 'string | number | bigint | boolean | null | undefined'」です。型パラメータ `U` にも同じエラーが出ています。ジェネリクスに制約を加えれば修正できます:

```typescript
type Join<T extends string[], U extends string | number> = T extends [
  infer S,
  ...infer R,
]
  ? `${S}${U}${Join<R, U>}`
  : "";
```

この制約は、入力の型パラメータが期待どおりかを確認するものです。次に、推論する型も文字列であることをコンパイラーに伝える必要があります。そこで、推論の部分にも同じ構文を加えます:

```typescript
type Join<T extends string[], U extends string | number> = T extends [
  infer S extends string,
  ...infer R extends string[],
]
  ? `${S}${U}${Join<R, U>}`
  : "";
```

かなり近づきましたが、まだです... この解答では、末尾に不要なダッシュが付いてしまいます。たとえば apple を渡すと、次のようになります:

```typescript
type R0 = Join<["a", "p", "p", "l", "e"], "-">;
// type R0 = "a-p-p-l-e-"
```

どうすれば取り除けるでしょうか？ 区切り文字をただ置くのではなく、文字列が残っているかどうかを確認してみましょう:

```typescript
type Join<T extends string[], U extends string | number> = T extends [
  infer S extends string,
  ...infer R extends string[],
]
  ? `${S}${R["length"] extends 0 ? never : never}${Join<R, U>}`
  : "";
```

そのために、残りが入っているタプル `R` の `length` を調べます。残りが空なら、処理するものはもうないので、区切り文字は必要ありません:

```typescript
type Join<T extends string[], U extends string | number> = T extends [
  infer S extends string,
  ...infer R extends string[],
]
  ? `${S}${R["length"] extends 0 ? "" : never}${Join<R, U>}`
  : "";
```

それ以外の場合は、区切り文字を置きます:

```typescript
type Join<T extends string[], U extends string | number> = T extends [
  infer S extends string,
  ...infer R extends string[],
]
  ? `${S}${R["length"] extends 0 ? "" : U}${Join<R, U>}`
  : "";
```

## 参考

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Generic Constraints](https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-constraints)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)
- [Indexed Access Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)

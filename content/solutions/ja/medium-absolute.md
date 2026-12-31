---
id: 529
title: Absolute
lang: ja
level: medium
tags: math template-literal
origin: ghaiklor
---

## 課題

string, number または bigint を受け取り、正の数を出力する `Absolute` 型を実装します。

例えば

```ts
type Test = -100;
type Result = Absolute<Test>; // expected to be "100"
```

## 解答

数値を絶対値にするいちばん簡単な方法は、文字列に変換して「-」記号を取り除くことです。冗談ではなく、文字どおり「-」記号を取り除きます。

型の Template Literal 型に「-」記号が含まれるかを確認し、含まれる場合は「-」記号を除いた部分を推論し、そうでなければ型そのものを返します:

```typescript
type Absolute<T extends number | string | bigint> = T extends `-${infer N}`
  ? N
  : T;
```

たとえば型 `T = “-50”` を渡すと、`“-<N>”` に一致し、`N` は「50」になります。このようにして動作します。

まだ失敗しているテストがあります。毎回文字列を返しているわけではないからです。正の数を渡すとリテラル型に一致せず、数値がそのまま返りますが、文字列を返さなければなりません。

`T` を Template Literal 型で包んで修正しましょう:

```typescript
type Absolute<T extends number | string | bigint> = T extends `-${infer N}`
  ? N
  : `${T}`;
```

それでも失敗するテストがあります。`T` が負の数値の場合を扱っていません。数値は条件の Template Literal 型に一致しないため、負の数が文字列として返ってしまいます。これを解決するには、数値を文字列に変換します:

```typescript
type Absolute<T extends number | string | bigint> = `${T}` extends `-${infer N}`
  ? N
  : `${T}`;
```

その結果、任意の `number`、`string`、`bigint` を受け取って文字列に変換する型ができました。その後、「-」記号を除いた数値を推論して返すか、文字列をそのまま返します。

## 参考

- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)

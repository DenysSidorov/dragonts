---
id: 116
title: Replace
lang: ja
level: medium
tags: template-literal
origin: ghaiklor
---

## 課題

文字列`S`に含まれる文字`From`を`To`に一度だけ置き換える型`Replace<S, From, To>`を実装します。

例えば

```ts
type replaced = Replace<'types are fun!', 'fun', 'awesome'>; // expected to be 'types are awesome!'
```

## 解答

入力の文字列 `S` の中で `From` に一致するものを見つけ、`To` に置き換える必要があります。つまり、文字列を 3 つの部分に分割し、それぞれを推論する必要があります。

まずそこから始めましょう。`From` が見つかるまでの左側の部分、`From` 自体、そしてその後ろのすべてを右側の部分として推論します:

```ts
type Replace<
  S,
  From extends string,
  To,
> = S extends `${infer L}${From}${infer R}` ? S : S;
```

推論が成功すれば、`From` が見つかり、その前後の文字列が得られています。そこで、各部分を組み立てて一致した部分を置き換えた、新しい Template Literal 型を返せます:

```ts
type Replace<
  S,
  From extends string,
  To extends string,
> = S extends `${infer L}${From}${infer R}` ? `${L}${To}${R}` : S;
```

この解答は、`From` が空文字列の場合を除いて問題なく動きます。空文字列の場合、TypeScript は各部分を推論しません。空文字列のエッジケースを加えて修正します:

```ts
type Replace<
  S extends string,
  From extends string,
  To extends string,
> = From extends ""
  ? S
  : S extends `${infer L}${From}${infer R}`
  ? `${L}${To}${R}`
  : S;
```

## 参考

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)

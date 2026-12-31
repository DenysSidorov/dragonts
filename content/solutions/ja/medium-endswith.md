---
id: 2693
title: EndsWith
lang: ja
level: medium
tags: template-literal
origin: ghaiklor
---

## 課題

2 つの正確な文字列型を受け取り、`T` が `U` で終わるかどうかを返す `EndsWith<T, U>` を実装してください

例:

```typescript
type a = EndsWith<'abc', 'bc'> // expected to be true
type b = EndsWith<'abc', 'abc'> // expected to be true
type c = EndsWith<'abc', 'd'> // expected to be false
```

## 解答

この課題は medium に分類されていますが、ここにあるべきではないと思います。medium というより easy のレベルです。とはいえ、判断するのは私ではありません。

文字列が指定された文字列で終わるかどうかを確認する必要があります。Template Literal 型が役立つことは明らかです。

まず、あらゆる文字列を表す Template Literal 型から始めましょう。この時点では中身を気にしないので、`any` 型のままでかまいません:

```typescript
type EndsWith<T extends string, U extends string> = T extends `${any}`
  ? never
  : never;
```

この文は「コンパイラーさん、文字列リテラル型 `T` が `any` 型を extends しているか確認して」と言っています。もちろん extends しているので、真になります。

次に、確認したい部分文字列を加えましょう。部分文字列は型パラメータ `U` で渡され、それが文字列の末尾にあるかを確認します。それでは、そうしましょう:

```typescript
type EndsWith<T extends string, U extends string> = T extends `${any}${U}`
  ? never
  : never;
```

この書き方で、文字列が何で始まってもよく、`U` で終わることを確認しています。単純ですね。あとは、結果に応じて真偽値のリテラル型を返すだけです:

```typescript
type EndsWith<T extends string, U extends string> = T extends `${any}${U}`
  ? true
  : false;
```

## 参考

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)

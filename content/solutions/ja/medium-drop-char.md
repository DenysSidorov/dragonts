---
id: 2070
title: Drop Char
lang: ja
level: medium
tags: template-literal infer
origin: ghaiklor
---

## 課題

文字列から、指定された文字を取り除いてください。

例:

```ts
type Butterfly = DropChar<' b u t t e r f l y ! ', ' '> // 'butterfly!'
```

## 解答

この課題を解くには、Template Literal 型について知っておく必要があります。詳しくは TypeScript ハンドブックで[読むことができます](https://www.typescriptlang.org/docs/handbook/2/template-literal-types.html)。

Template Literal 型を使うと、文字列から必要な部分を推論し、それが期待どおりかを確認できます。いちばん簡単なケースから始めましょう。文字列の左側と右側を推論します。その間の区切りは、探している文字そのものです。

```typescript
type DropChar<S, C> = S extends `${infer L}${C}${infer R}` ? never : never;
```

この書き方では「Type ‘C’ is not assignable to type ‘string | number | bigint | boolean | null | undefined’.」というコンパイルエラーが出ます。ジェネリック制約を加えれば解決します。

```typescript
type DropChar<S, C extends string> = S extends `${infer L}${C}${infer R}`
  ? never
  : never;
```

これで、すべての部分と、その間にある `C` の文字がそろっていることがはっきりわかります。`C` を取り除く必要があるので、それを除いた左側と右側を返します。

```typescript
type DropChar<S, C extends string> = S extends `${infer L}${C}${infer R}`
  ? `${L}${R}`
  : never;
```

こうして、文字列から 1 文字を取り除きました。ほかの文字も取り除くには、型を再帰的に呼び出し続ける必要があります。

```typescript
type DropChar<S, C extends string> = S extends `${infer L}${C}${infer R}`
  ? DropChar<`${L}${R}`, C>
  : never;
```

これで、探しているパターンがない場合を除くすべてのケースに対応しました。パターンがない場合は、入力の文字列をそのまま返すだけです。

```typescript
type DropChar<S, C extends string> = S extends `${infer L}${C}${infer R}`
  ? DropChar<`${L}${R}`, C>
  : S;
```

## 参考

- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/2/template-literal-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)

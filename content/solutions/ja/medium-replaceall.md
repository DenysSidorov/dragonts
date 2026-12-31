---
id: 119
title: ReplaceAll
lang: ja
level: medium
tags: template-literal
origin: ghaiklor
---

## 課題

文字列`S`に含まれる部分文字列`From`を`To`に置き換える型`ReplaceAll<S, From, To>`を実装します。

例えば

```ts
type replaced = ReplaceAll<'t y p e s', ' ', ''>; // expected to be 'types'
```

## 解答

この解答は、[`Replace`](./medium-replace.md) 型の解答をもとにします。

入力の文字列 `S` は 3 つの部分に分割する必要があります。`From` より前の左側の部分、`From` 自体、`From` より後ろの右側の部分です。これは Conditional 型と推論で実現できます。

文字列を推論して各部分がわかったら、それらと、求められている `To` の部分から組み立てた新しい Template Literal 型を返せます:

```ts
type ReplaceAll<
  S extends string,
  From extends string,
  To extends string,
> = From extends ""
  ? S
  : S extends `${infer L}${From}${infer R}`
  ? `${L}${To}${R}`
  : S;
```

この解答は 1 つの一致だけを置き換えますが、すべての一致を置き換える必要があります。新しい文字列を型パラメータとして型自身に（再帰的に）渡せば、簡単に実現できます:

```ts
type ReplaceAll<
  S extends string,
  From extends string,
  To extends string,
> = From extends ""
  ? S
  : S extends `${infer L}${From}${infer R}`
  ? ReplaceAll<`${L}${To}${R}`, From, To>
  : S;
```

ただし、次の再帰呼び出しで、文字が予期しない形で置き換えられることがあります。たとえば `ReplaceAll<"fooo", "fo", "f">` を呼び出すと、`foo -> fo -> f` となってしまいます。そのため、処理済みの文字列を覚えておく必要があります:

```typescript
type ReplaceAll<
  S extends string,
  From extends string,
  To extends string,
  Before extends string = "",
> = From extends ""
  ? S
  : S extends `${Before}${infer L}${From}${infer R}`
  ? ReplaceAll<`${Before}${L}${To}${R}`, From, To, `${Before}${L}${To}`>
  : S;
```

## 参考

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)

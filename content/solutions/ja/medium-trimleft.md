---
id: 106
title: Trim Left
lang: ja
level: medium
tags: template-literal
origin: ghaiklor
---

## 課題

文字列を受け取り、先頭の空白を削除した新しい文字列を返す `TrimLeft<T>` を実装します。

例えば

```ts
type trimmed = TrimLeft<'  Hello World  '> // expected to be 'Hello World  '
```

## 解答

型の中でテンプレート文字列を扱う必要があるときは、[Template Literal 型](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)を使います。これにより、型システムで文字列を表現できます。

ここには 2 つのケースがあります。左側に空白がある文字列と、空白がない文字列です。空白がある場合は、文字列の残りの部分を推論し、もう一度空白があるかを確認する必要があります。そうでなければ、推論した部分をそのまま返します。

型推論を使えるように Conditional 型を書き、Template Literal 型と組み合わせましょう:

```ts
type TrimLeft<S> = S extends ` ${infer T}` ? TrimLeft<T> : S;
```

ところが、これでは解答になりません。合格しないテストケースがあります。改行とタブを扱っていないからです。空白をこの 3 つのユニオンに置き換えて修正しましょう:

```ts
type TrimLeft<S> = S extends `${" " | "\n" | "\t"}${infer T}` ? TrimLeft<T> : S;
```

## 参考

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)

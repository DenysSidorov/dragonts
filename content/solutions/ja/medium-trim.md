---
id: 108
title: Trim
lang: ja
level: medium
tags: template-literal
origin: ghaiklor
---

## 課題

文字列を受け取り、両端の空白を削除した新しい文字列を返す `Trim<T>` を実装します。

例えば

```ts
type trimmed = Trim<'  Hello World  '> // expected to be 'Hello World'
```

## 解答

[`TrimLeft<T>`](./medium-trimleft.md) と（ほぼ）同じ課題です。そこでは、[Template Literal 型](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)を使って、型システムで文字列を表現しました。

今回は 3 つのケースがあります。左側に空白がある場合、右側に空白がある場合、両側に空白がない場合です。

左側に空白がある場合から表現しましょう。Template Literal 型と Conditional 型を組み合わせると、空白を除いた残りの文字列を推論できます。この場合は、なくなるまで左側の空白を再帰的に取り除き続け、なくなったら文字列をそのまま返します:

```ts
type Trim<S> = S extends ` ${infer R}` ? Trim<R> : S;
```

左側に空白がなくなったら、右側に空白があるかを確認し、同じことをする必要があります:

```ts
type Trim<S> = S extends ` ${infer R}`
  ? Trim<R>
  : S extends `${infer L} `
  ? Trim<L>
  : S;
```

こうして、左側の空白を取り除き、次に右側の空白を取り除きます。空白がなくなったら、文字列自体を返します。

しかし、失敗するテストケースがあります。改行とタブを扱っていないからです。

ユニオン型を重複させたくないので、別の型を作り、空白をそのユニオン型に置き換えました:

```ts
type Whitespace = " " | "\n" | "\t";
type Trim<S> = S extends `${Whitespace}${infer R}`
  ? Trim<R>
  : S extends `${infer L}${Whitespace}`
  ? Trim<L>
  : S;
```

## 参考

- [Union Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#union-types)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive conditional types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)

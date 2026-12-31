---
id: 110
title: Capitalize
lang: ja
level: medium
tags: template-literal
origin: ghaiklor
---

## 課題

文字列の最初の文字を大文字に変換し、それ以外はそのままにする `Capitalize<T>` を実装します。

例えば

```ts
type capitalized = Capitalize<'hello world'> // expected to be 'Hello world'
```

## 解答

最初は、この課題の意味がわかりませんでした。文字列リテラル型の文字を大文字にする汎用的な解答は実装できません。組み込み型の `Capitalize` を使えば、とても簡単です:

```ts
type MyCapitalize<S extends string> = Capitalize<S>;
```

しかし、それは出題の意図ではないと思います。組み込みの `Capitalize` 型は使えず、汎用的な解答も実装できません。それなしで、どうやって文字を大文字にするのでしょうか？ もちろん、辞書を使います！

解答を簡単にするため、必要な文字、つまり `f` だけの辞書を作りました:

```ts
interface CapitalizedChars {
  f: "F";
}
```

辞書ができたので、次は型の最初の文字を推論しましょう。Conditional 型と推論を使う定番の書き方です:

```ts
type Capitalize<S> = S extends `${infer C}${infer T}` ? C : S;
```

型パラメータ `C` に最初の文字が入りました。この文字が辞書にあるかを確認します。あれば辞書から大文字を返し、なければ最初の文字をそのまま返します:

```ts
interface CapitalizedChars {
  f: "F";
}
type Capitalize<S> = S extends `${infer C}${infer T}`
  ? `${C extends keyof CapitalizedChars ? CapitalizedChars[C] : C}${T}`
  : S;
```

## 参考

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)
- [keyof and Lookup Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-2-1.html#keyof-and-lookup-types)

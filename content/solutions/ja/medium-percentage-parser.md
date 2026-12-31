---
id: 1978
title: Percentage Parser
lang: ja
level: medium
tags: parser
origin: ghaiklor
---

## 課題

PercentageParser<T extends string> を実装してください。正規表現 `/^(\+|\-)?(\d*)?(\%)?$/` に従って T をマッチさせ、3 つのマッチを取得します。

構造は [`プラスまたはマイナス`, `数値`, `単位`] です。取得できなかった場合は、空文字列がデフォルトになります。

例:

```ts
type PString1 = ""
type PString2 = "+85%"
type PString3 = "-85%"
type PString4 = "85%"
type PString5 = "85"

type R1 = PercentageParser<PString1> // expected ['', '', '']
type R2 = PercentageParser<PString2> // expected ["+", "85", "%"]
type R3 = PercentageParser<PString3> // expected ["-", "85", "%"]
type R4 = PercentageParser<PString4> // expected ["", "85", "%"]
type R5 = PercentageParser<PString5> // expected ["", "85", ""]
```

## 解答

何かをパースするのは、（私にとっては）とても面白い作業です。とはいえ、使えるのが型システムだけのここでは、できることは多くありません。後世に残る見事な解答にはなりませんが、十分にまともなものにはなるでしょう。

文字列から 3 つの要素、つまり符号、数値、パーセント記号をパースする必要があります。解答を簡単にするために、この作業を 3 つの別々の型に分けましょう。1 つ目の型は文字列から符号をパースし、2 つ目は数値を、3 つ目はパーセント記号を返します。

まず符号から始めましょう。文字列の最初の文字がプラスかマイナスかを確認する必要があります。そのために、最初の文字を推論します:

```typescript
type ParseSign<T extends string> = T extends `${infer S}${any}` ? never : never;
```

型パラメータ `S` に最初の文字が入ったので、それがプラスかマイナスかを確認できます。そうであれば、推論したばかりの符号 `S` を返します。それ以外の場合はすべて空文字列を返します。プラスもマイナスもないという意味です:

```typescript
type ParseSign<T extends string> = T extends `${infer S}${any}`
  ? S extends "+" | "-"
    ? S
    : ""
  : "";
```

こうして、文字列に符号があればそれを返す型ができました。パーセント記号にも同じことをします。

入力の文字列の末尾にパーセント記号があるかを確認しましょう:

```typescript
type ParsePercent<T extends string> = T extends `${any}%` ? never : never;
```

パーセント記号があれば... パーセント記号を返し、なければ空文字列を返します。それだけです。

```typescript
type ParsePercent<T extends string> = T extends `${any}%` ? "%" : "";
```

記号を取得する 2 つのパーサーができたので、数値そのものについて考えましょう。文字列のうち、記号に挟まれた部分を推論する必要があります。問題は、これらの記号が省略可能なことです。

省略可能な文字に対応するには、すでに書いた、文字を確認するロジックを繰り返す必要があります。なぜでしょうか？ 記号を取り除かないと、数値の中に残ってしまうからです。それは不要です。記号があるときだけ取り除く必要があります。

幸い、それは先ほどのパーサーですでに実現しています。あとは、それらを組み合わせて数値を推論するだけです:

```typescript
type ParseNumber<T extends string> =
  T extends `${ParseSign<T>}${infer N}${ParsePercent<T>}` ? never : never;
```

何が起きているかわかりますか？ まず符号をパースし、あれば、その文字が Template Literal 型の一部になります。そのため、推論する部分には符号が含まれません。パーセント記号も同じです。パーセント記号があれば、推論する部分ではなく Template Literal 型の一部になります。

これで、`infer` キーワードで推論した数値だけが残ります。それを返しましょう:

```typescript
type ParseNumber<T extends string> =
  T extends `${ParseSign<T>}${infer N}${ParsePercent<T>}` ? N : "";
```

これらをどう組み合わせるかは、もうおわかりでしょう。課題の説明にあるとおり、3 つの要素を持つタプルを返す必要があります。そうして、作った型で埋めましょう:

```typescript
type PercentageParser<A extends string> = [
  ParseSign<A>,
  ParseNumber<A>,
  ParsePercent<A>,
];
```

おめでとうございます！ 型システムで実装した簡単なパーサーができました。

## 参考

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)

---
id: 298
title: Length of String
lang: ja
level: medium
tags: template-literal
origin: ghaiklor
---

## 課題

`String#length` と同じように、文字列リテラルの長さを計算します。

## 解答

最初は単純な解答を試しました。インデックス型で `length` プロパティにアクセスする方法です。TypeScript が賢く値を取得してくれるかもしれないと思ったのです:

```typescript
type LengthOfString<S extends string> = S["length"];
```

残念ながら、そうはいきません。評価された型は数値リテラル型ではなく `number` になります。別の方法を考える必要があります。

最初の文字と残りを、最初の文字がなくなるまで再帰的に推論するのはどうでしょうか？ そうすれば、再帰そのものがカウンターになります。まず、文字列の最初の文字と残りを推論する型を書きましょう:

```typescript
type LengthOfString<S extends string> = S extends `${infer C}${infer T}`
  ? never
  : never;
```

型パラメータ `C` には文字列の最初の文字が、`T` には残りが入ります。残りを渡して型自身を再帰的に呼び出すと、いつか文字がなくなるところで止まります:

```typescript
type LengthOfString<S extends string> = S extends `${infer C}${infer T}`
  ? LengthOfString<T>
  : never;
```

問題は、カウンターをどこに保存すればよいかわからないことです。もちろん、数を蓄積する型パラメータをもう 1 つ追加できますが、TypeScript の型システムには数値を操作する手段がありません。型パラメータを追加して、その値を増やすだけでよければ素晴らしいのですが。

その代わりに、型パラメータを文字のタプルにし、再帰呼び出しのたびに最初の文字を加えていくことができます:

```typescript
type LengthOfString<
  S extends string,
  A extends string[],
> = S extends `${infer C}${infer T}` ? LengthOfString<T, [C, ...A]> : never;
```

文字列リテラル型を、新しい型パラメータに格納した文字のタプルに「変換」するわけです。文字がなくなったら（再帰の基本ケース）、タプルの長さを返すだけです:

```typescript
type LengthOfString<
  S extends string,
  A extends string[],
> = S extends `${infer C}${infer T}`
  ? LengthOfString<T, [C, ...A]>
  : A["length"];
```

型パラメータを追加したことで、テストが壊れてしまいました。1 つだった型パラメータが 2 つ必要になったからです。型パラメータのデフォルトを空のタプルにして修正しましょう:

```typescript
type LengthOfString<
  S extends string,
  A extends string[] = [],
> = S extends `${infer C}${infer T}`
  ? LengthOfString<T, [C, ...A]>
  : A["length"];
```

## 参考

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
- [Index Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)

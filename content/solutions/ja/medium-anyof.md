---
id: 949
title: AnyOf
lang: ja
level: medium
tags: array
origin: ghaiklor
---

## 課題

Pythonの `any` 関数のような型を実装してください。実装する型は配列を受け取り、その配列のいずれかの要素が真ならば `true` を返します。なお、受け取った配列が空配列の場合は `false` を返します。

例えば:

```ts
type Sample1 = AnyOf<[1, "", false, [], {}]> // expected to be true.
type Sample2 = AnyOf<[0, "", false, [], {}]> // expected to be false.
```

## 解答

この課題を見て最初に思いついたのは、[Distributive Conditional 型](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#distributive-conditional-types)を使うことでした。

`T[number]` という構文を使えば、タプルのすべての要素のユニオンを取得できます。要素のユニオンを走査すると、`false` または `true` 型のユニオンが得られます。すべての要素が `false` を返した場合は、`false` 型リテラルになります。しかし、`true` に相当する要素が 1 つでもあれば、`true` 型リテラルが現れます。したがって、ユニオンは `false` と `true` の型リテラルで構成され、その結果は `boolean` になります。この結果を `false` 型リテラルと比べれば、`true` の要素があったかどうかがわかります。

しかし、実際の実装はかなり奇妙なものになりました。好みではありません。見てください:

```typescript
type AnyOf<T extends readonly any[], I = T[number]> = (
  I extends any ? (I extends Falsy ? false : true) : never
) extends false
  ? false
  : true;
```

そこで、もっと保守しやすくできないかと考えました。実は、できます。タプル型からの推論と Variadic Tuple 型の組み合わせを思い出しましょう。[Last](./medium-last.md) や [Pop](./medium-pop.md) などの課題を解くときに使いました。

まず、タプルから 1 つの要素と残りを推論します:

```typescript
type AnyOf<T extends readonly any[]> = T extends [infer H, ...infer T]
  ? never
  : never;
```

推論した要素 `H` が falsy かどうかは、どうすれば確認できるでしょうか？ まず、falsy な型を表す型を作ります。`Falsy` と呼びましょう:

```typescript
type Falsy = 0 | "" | false | [] | { [P in any]: never };
```

falsy な値を表す型があれば、Conditional 型で `H` がその型を extends しているかを確認するだけです:

```typescript
type AnyOf<T extends readonly any[]> = T extends [infer H, ...infer T]
  ? H extends Falsy
    ? never
    : never
  : never;
```

要素が falsy の場合はどうするでしょうか？ truthy な要素が 1 つでもあるかを、まだ探している途中だということです。そこで再帰的に続けます:

```typescript
type AnyOf<T extends readonly any[]> = T extends [infer H, ...infer T]
  ? H extends Falsy
    ? AnyOf<T>
    : never
  : never;
```

最後に、要素が falsy でないとわかれば、それは truthy です。truthy な要素があるとすでにわかっているので、再帰を続ける意味はありません。`true` 型リテラルを返して再帰を抜けます:

```typescript
type AnyOf<T extends readonly any[]> = T extends [infer H, ...infer T]
  ? H extends Falsy
    ? AnyOf<T>
    : true
  : never;
```

最後の状態は、タプルが空のときです。この場合、推論は成立しません。つまり、truthy な要素は確実に存在しないということなので、`false` を返します:

```typescript
type AnyOf<T extends readonly any[]> = T extends [infer H, ...infer T]
  ? H extends Falsy
    ? AnyOf<T>
    : true
  : false;
```

こうして型システムで `AnyOf` 関数を実装できました。参考までに、実装の全体を示します:

```typescript
type Falsy = 0 | "" | false | [] | { [P in any]: never };

type AnyOf<T extends readonly any[]> = T extends [infer H, ...infer T]
  ? H extends Falsy
    ? AnyOf<T>
    : true
  : false;
```

## 参考

- [Union Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#union-types)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)

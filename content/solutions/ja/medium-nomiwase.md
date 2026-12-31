---
id: 4260
title: AllCombinations
lang: ja
level: medium
tags: union
origin: ghaiklor
---

## 課題

指定された文字列に含まれる文字をそれぞれ最大で1度だけ使った文字列のすべての組み合わせの型`AllCombinations`を実装します。

例えば

```ts

type AllCombinations_ABC = AllCombinations<'ABC'>;
// should be '' | 'A' | 'B' | 'C' | 'AB' | 'AC' | 'BA' | 'BC' | 'CA' | 'CB' | 'ABC' | 'ACB' | 'BAC' | 'BCA' | 'CAB' | 'CBA'
```

## 解答

この課題を解くには時間がかかり、ほかの人からのヒントも必要でした。ところどころ、かなり難しい部分があります。できるだけ段階的に説明するつもりですが、すべてをうまく説明できる保証はありません。ご了承ください。コメントで自由に議論し、あなたの説明や解答も提案してください。よろしくお願いします！

文字の組み合わせを作る必要があります。まず思い浮かぶのは、文字のユニオンを使い、Mapped 型でそれを走査することです。文字列から文字のユニオンを得る方法は、別の解答 [StringToUnion](./medium-string-to-union.md) で見ることができます。ここでは詳しく立ち入りません。わからない点があれば、[StringToUnion](./medium-string-to-union.md) の解答をご覧ください。

文字列から文字のユニオンを得る型は次のとおりです:

```typescript
type StringToUnion<S> = S extends `${infer C}${infer R}`
  ? C | StringToUnion<R>
  : never;

type R0 = StringToUnion<"ABCD">;
// type R0 = "A" | "B" | "C" | "D"
```

簡単に言うと、文字列を最初の文字と残りに分割します。最初の文字はユニオンの要素になり、残りは再帰的に同じ型に渡されます。これで、まさに必要な文字のユニオンが得られます。

文字のユニオンがあれば、走査はずっと簡単です。実装すべき空の型から始めましょう:

```typescript
type AllCombinations<S> = any;
```

ここで、型パラメータ `S` には扱う文字列が入ります。文字のユニオンを保持する型パラメータをもう 1 つ追加し、`U` と呼びましょう:

```typescript
type AllCombinations<S, U = StringToUnion<S>> = any;
```

こうすると、`S` に文字列を渡して型を呼び出したとき、型パラメータ `U` には `S` の文字のユニオンが入ります。実際の動作を見てみましょう:

```typescript
type R0 = AllCombinations<"ABCD">;
// type S = 'ABCD'
// type U = 'A' | 'B' | 'C' | 'D'
```

組み合わせを作るには、ユニオンから文字を 1 つ取り出し、その後ろにほかの組み合わせを付け加える必要があります。これを文字がなくなるまで続けます。そこで、ユニオンが空かどうかを確認する Conditional 型から始めます。`StringToUnion` 型は、文字がないときに `never` 型を返すことを思い出してください。つまり、ここで確認するのは、実際には `never` 型かどうかです:

```typescript
type AllCombinations<S, U = StringToUnion<S>> = U extends never ? never : never;
```

ユニオンが空であれば、文字がもう残っていないということなので、空文字列を返せます:

```typescript
type AllCombinations<S, U = StringToUnion<S>> = U extends never ? "" : never;
```

そうでなければ、ユニオンから文字を 1 つと、残りの文字を取り出す必要があります。分配的な Mapped 型を使えば簡単に実現できます。ただし、一度に詰め込みすぎないように、ひとまず文字をそのまま返す Mapped 型を加えましょう:

```typescript
type AllCombinations<S, U = StringToUnion<S>> = U extends never
  ? ""
  : { [C in U]: C };
```

この型により、キーと値がどちらも文字列の文字であるオブジェクト型が得られます。たとえば:

```typescript
type R0 = AllCombinations<"ABCD">;
// type R0 = { A: "A"; } | { B: "B"; } | { C: "C"; } | { D: "D"; }
```

コンパイラーが「Type 'U' is not assignable to type 'string | number | symbol'」と警告しています。型パラメータ `U` にジェネリック制約を加えれば修正できます:

```typescript
type AllCombinations<S, U extends string = StringToUnion<S>> = U extends never
  ? ""
  : { [C in U]: C };
```

文字ごとのプロパティができたので、1 つの文字を組み合わせに置き換えていきます。値を `C` にする代わりに、`C` で始まり、ほかの組み合わせが続く文字列にする必要があります:

```typescript
type AllCombinations<S, U extends string = StringToUnion<S>> = U extends never
  ? ""
  : { [C in U]: `${C}${AllCombinations<never, never>}` };
```

ただし、`AllCombinations` 型を再帰的に呼び出すとき、パラメータとして 2 つの `never` 型を置きました。代わりに何を置くべきかを考えましょう。

1 つ目の型パラメータ `S` は入力の文字列として使われますが、文字のユニオンがすでにあるので、この段階では気にする必要はありません。2 つ目の型パラメータは、扱う文字です。そのうちの 1 つ（`C`）はすでに置かれているので、それを除いた残りを渡す必要があります。そこで、ユニオンから `C` を除外します:

```typescript
type AllCombinations<S, U extends string = StringToUnion<S>> = U extends never
  ? ""
  : { [C in U]: `${C}${AllCombinations<never, Exclude<U, C>>}` };
```

`U` はユニオンなので、`never` 型と照合するときに Conditional 型が分配されないようにする必要があります。そのために、両方を角括弧で囲みます。そうしないと、型が `never` かどうかを確認できません。これについては、別の解答 [IsNever](./medium-isnever.md) で詳しく読めます。

```typescript
type AllCombinations<S, U extends string = StringToUnion<S>> = [U] extends [
  never,
]
  ? ""
  : { [C in U]: `${C}${AllCombinations<never, Exclude<U, C>>}` };
```

この時点で、文字の組み合わせがオブジェクトの形で得られています。これをユニオンに戻すには、オブジェクト型に Indexed Access 型を使い、`U` のキーにあるものをすべて取得します:

```typescript
type AllCombinations<S, U extends string = StringToUnion<S>> = [U] extends [
  never,
]
  ? ""
  : { [C in U]: `${C}${AllCombinations<never, Exclude<U, C>>}` }[U];
```

こうすると、キーと値の形のオブジェクトではなく、オブジェクトのすべての値のユニオン、つまり求めている組み合わせが得られます。

パズルの最後のピースは、ユニオンに空文字列を加えることです:

```typescript
type AllCombinations<S, U extends string = StringToUnion<S>> = [U] extends [
  never,
]
  ? ""
  : "" | { [C in U]: `${C}${AllCombinations<never, Exclude<U, C>>}` }[U];
```

2 つの型からなる解答の全体は次のとおりです:

```typescript
type StringToUnion<S> = S extends `${infer C}${infer R}`
  ? C | StringToUnion<R>
  : never;

type AllCombinations<S, U extends string = StringToUnion<S>> = [U] extends [
  never,
]
  ? ""
  : "" | { [C in U]: `${C}${AllCombinations<never, Exclude<U, C>>}` }[U];
```

## 参考

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Generic Constraints](https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-constraints)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Distributive Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#distributive-conditional-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/2/template-literal-types.html)
- [Union Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#union-types)
- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)

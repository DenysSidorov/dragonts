---
id: 2257
title: MinusOne
lang: ja
level: medium
tags: math
origin: ghaiklor
---

## 課題

（常に正の）数値が型として与えられます。それを 1 だけ減らした数値を返してください。

例:

```ts
type Zero = MinusOne<1> // 0
type FiftyFour = MinusOne<55> // 54
```

## 解答

これは本当に難しい課題です。TypeScript には、数値リテラル型を扱うための手段がまったくありません。

そのため、何らかの回避策が必要で、楽しい作業にはならないでしょう。かなりハック的な解答になること、そして（執筆時点で）もっとよい方法があるかはわからないことをご了承ください。

まず、「リテラル型として明示せずに数値リテラル型を扱ったのはどこだったか？」と自問しました。思いついた答えはただ 1 つ、タプルでした！

タプルを扱い、Indexed Access 型でその長さを取得する課題がありました。構文を覚えていますか？ タプルの `length` プロパティに直接アクセスするだけという、簡単なものでした。

そこで、必要な長さ（入力の数値）のタプルを作り、そこから最後の要素を除いた部分を推論すればよいと考えました。その後、推論したタプル、つまり要素が 1 つ少ないタプルの長さを取得します。

必要な長さのタプルを作る補助型から始めましょう。`Tuple` と呼ぶことにします:

```typescript
type Tuple<L extends number, T extends unknown[] = []> = never;
```

この型は、タプルの長さと、タプル自体を保持する一時的なアキュムレータを受け取ります。次に、一時的なアキュムレータが必要な長さになっているかを確認します。そのために `length` プロパティにアクセスし、必要な長さと比較します:

```typescript
type Tuple<L extends number, T extends unknown[] = []> = T["length"] extends L
  ? never
  : never;
```

必要な長さのタプルになったら、それを返します:

```typescript
type Tuple<L extends number, T extends unknown[] = []> = T["length"] extends L
  ? T
  : never;
```

しかし、必要なタプルがまだできていない間は、何とかして作らなければなりません。そのために再帰的な型を使い、一時的なアキュムレータに要素を 1 つ追加します。必要な数の要素がそろうまで、これを繰り返します:

```typescript
type Tuple<L extends number, T extends unknown[] = []> = T["length"] extends L
  ? T
  : Tuple<L, [...T, unknown]>;
```

たとえば `5` をパラメータとしてこの型を呼び出すと、5 つの `unknown` 要素を持つタプルが得られます。そのタプルの `length` プロパティにアクセスすると、数値リテラル型 `5` が返ります。まさに必要なものです。

このようなタプルから、数値リテラル型 `4` を得るにはどうすればよいでしょうか？ タプルから、最後の要素を除いた部分を推論すればよいのです！

```typescript
type MinusOne<T extends number> = Tuple<T> extends [...infer L, unknown]
  ? never
  : never;
```

この書き方で、型パラメータ `L` には、最後の要素 `unknown` を除いたタプルが入ります。つまり、要素が 1 つ少ないタプルです。

あとは、`length` プロパティの型の値を返すだけです:

```typescript
type MinusOne<T extends number> = Tuple<T> extends [...infer L, unknown]
  ? L["length"]
  : never;
```

こうして、型システムで簡単な引き算を実装できました。たとえば `MinusOne<5>` を呼び出すと、結果として型リテラル `4` が得られます。

```typescript
type Tuple<L extends number, T extends unknown[] = []> = T["length"] extends L
  ? T
  : Tuple<L, [...T, unknown]>;
type MinusOne<T extends number> = Tuple<T> extends [...infer L, unknown]
  ? L["length"]
  : never;
```

ただし、最近の TypeScript のバージョンでは、再帰呼び出しのチェックが追加されています。そのため正直に言うと、50 より大きい数値を含むテストには合格しません。つまり、これを解答だと言い切ることはできません。

もっとよいアイデアがあれば、ぜひ説明を添えてコメントに残してください。よろしくお願いします！

## 参考

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Indexed Access Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)

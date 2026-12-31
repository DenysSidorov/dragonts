---
id: 8640
title: Number Range
lang: ja
level: medium
tags: union number
origin: ghaiklor
---

## 課題

数値の範囲を制限したいことがあります... たとえば次のような場合です。

```ts
type result = NumberRange<2 , 9> //  | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 
```

## 解答

私は算術に関する課題が大好きで、同時に大嫌いでもあります。難しく、回避策の上に成り立っているからです。難しいところが好きで、回避策に頼るところが嫌いです。

ともかく、数値から始めましょう。特定の数値のユニオンを得る必要があります。数値のユニオンを得るには、Lookup 型を使えばよいのです。たとえば、0-5 の範囲のタプルがあり、`number` 型で Lookup 型を使えば、ユニオンが得られます:

```typescript
type R0 = [0, 1, 2, 3, 4, 5][number];
// R0 is 0 | 1 | 2 | 3 | 4 | 5
```

つまり、必要な数値が入ったタプルがあれば、この課題を解けます。どうやって作ればよいでしょうか？

まず、特定の長さのタプルを作ることから始めます。それを作る型を `Tuple` と呼びましょう。この型には、タプルの長さを指定する型パラメータ `L` が 1 つあります:

```typescript
type Tuple<L extends number> = any;
```

たとえば、長さ 2 のタプルを作りたいとします。型パラメータ `L` は 2 になります。これを何と比較すればよいでしょうか？

タプルがあれば、Lookup 型で `length` プロパティを取得できます。これはタプルの長さを数値で返します。タプルの長さが型パラメータ `L` と等しければ、求めるタプルができています:

```typescript
type Tuple<L extends number> = A["length"] extends L ? never : never;
```

定義に型パラメータ `A`（アキュムレータ）を追加し、デフォルトを空にして、型パラメータ `A` が未定義であるというコンパイルエラーを修正しましょう:

```typescript
type Tuple<L extends number, A extends never[] = []> = A["length"] extends L
  ? never
  : never;
```

アキュムレータの長さが 0 で、必要な長さが 2 の場合、条件は満たされません。その場合は、アキュムレータの長さが必要な長さと一致するまで、要素を追加しながら自分自身を再帰的に呼び出します:

```typescript
type Tuple<L extends number, A extends never[] = []> = A["length"] extends L
  ? never
  : Tuple<L, [...A, never]>;
```

アキュムレータが必要な長さになれば、Conditional 型の条件が満たされ、それを返せます:

```typescript
type Tuple<L extends number, A extends never[] = []> = A["length"] extends L
  ? A
  : Tuple<L, [...A, never]>;
```

この型の使い方はとても簡単です。たとえば、タプルの長さとして 5 を渡すと、never が 5 つ得られます:

```typescript
type R0 = Tuple<5>;
// R0 is [never, never, never, never, never]
```

必要な長さのタプルを `never` 型で埋めて作る型ができました。課題に戻りましょう。

範囲の最小値と最大値を指定する、下限（L）と上限（H）のパラメータがあります:

```typescript
type NumberRange<L, H> = any;
```

`never` で埋めた長さ `L` のタプルを作ると、0-L の範囲が得られます。これを別のアキュムレータ `A` のデフォルトとして置きます:

```typescript
type NumberRange<
  L extends number,
  H extends number,
  A extends number[] = Tuple<L>,
> = any;
```

今は位置 `L` にいるので、後でユニオンに使う実際の数値でタプルを埋めていく必要があります。タプルの値はインデックスと一致するので、`length` プロパティをそのまま値として使えます:

```typescript
type NumberRange<
  L extends number,
  H extends number,
  A extends number[] = Tuple<L>,
> = [...A, A["length"]];
```

`L` までは `never` が並び、ここからは `L` 以上の実際の数値が得られます。これを位置 `H` に達するまで再帰的に繰り返す必要があります。そこで、アキュムレータの長さが `H` と等しいかを確認し、等しくなければ再帰します:

```typescript
type NumberRange<
  L extends number,
  H extends number,
  A extends number[] = Tuple<L>,
> = A["length"] extends H ? never : NumberRange<L, H, [...A, A["length"]]>;
```

この時点で、位置 `L` までは `never` 型、位置 `H` までは実際の数値が入ったタプルができています。残っているのは、長さが `H` と一致したときに、組み立てたアキュムレータを返すことだけです:

```typescript
type NumberRange<
  L extends number,
  H extends number,
  A extends number[] = Tuple<L>,
> = A["length"] extends H ? A : NumberRange<L, H, [...A, A["length"]]>;
```

ただし、アキュムレータには最後の要素が含まれていません。そこで、`length` の値もタプルに加えます:

```typescript
type NumberRange<
  L extends number,
  H extends number,
  A extends number[] = Tuple<L>,
> = A["length"] extends H
  ? [...A, A["length"]]
  : NumberRange<L, H, [...A, A["length"]]>;
```

これで必要なタプルができました。`0` から `L` までは `never` 型、`L` から `H` までは数値です。`never` 型はユニオンでは無視されるので、気にする必要はありません。あとは `number` 型で Lookup 型を使い、ユニオンを取得するだけです:

```typescript
type NumberRange<
  L extends number,
  H extends number,
  A extends number[] = Tuple<L>,
> = A["length"] extends H
  ? [...A, A["length"]][number]
  : NumberRange<L, H, [...A, A["length"]]>;
```

`Tuple` 型を含む解答の全体は次のとおりです:

```typescript
type Tuple<L extends number, A extends never[] = []> = A["length"] extends L
  ? A
  : Tuple<L, [...A, never]>;

type NumberRange<
  L extends number,
  H extends number,
  A extends number[] = Tuple<L>,
> = A["length"] extends H
  ? [...A, A["length"]][number]
  : NumberRange<L, H, [...A, A["length"]]>;
```

最初からすべてを理解するのは難しいと思います。ゆっくり時間をかけて何度か読み返し、コードを追ってみてください。すぐに理解できるはずです。

## 参考

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Generic Constraints](https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-constraints)
- [Indexed Access Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)

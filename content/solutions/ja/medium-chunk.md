---
id: 4499
title: Chunk
lang: ja
level: medium
tags: tuple
origin: ghaiklor
---

## 課題

`lodash` をご存じですか？ `Chunk` はその中でもとても便利な関数です。実装してみましょう。`Chunk<T, N>` は必須の型パラメータを 2 つ取ります。`T` は`タプル`、`N` は`1 以上の整数`でなければなりません

```ts
type exp1 = Chunk<[1, 2, 3], 2> // expected to be [[1, 2], [3]]
type exp2 = Chunk<[1, 2, 3], 4> // expected to be [[1, 2, 3]]
type exp3 = Chunk<[1, 2, 3], 1> // expected to be [[1], [2], [3]]
```

## 解答

この課題は手ごわいものでした。しかし最終的に、私の考えでは理解しやすい解答にたどり着きました。まず、契約を宣言する最初の型から始めます:

```typescript
type Chunk<T, N> = any;
```

タプルのチャンクを蓄積する必要があるので、サイズ `N` のチャンクを蓄積する省略可能な型パラメータ `A` を用意するのが妥当でしょう。型パラメータ `A` のデフォルトは空のタプルです:

```typescript
type Chunk<T, N, A extends unknown[] = []> = any;
```

一時的なチャンクに使う空のアキュムレータができたので、`T` を分割していきます。分割するのは、タプルの最初の要素と残りです:

```typescript
type Chunk<T, N, A extends unknown[] = []> = T extends [infer H, ...infer T]
  ? never
  : never;
```

タプル `T` の各部分が得られたので、アキュムレータが必要なサイズになっているかを確認できます。そのために、アキュムレータの型の `length` プロパティを調べます。型パラメータ `A` にはタプルであるというジェネリック制約があるので、これが可能です。

```typescript
type Chunk<T, N, A extends unknown[] = []> = T extends [infer H, ...infer T]
  ? A["length"] extends N
    ? never
    : never
  : never;
```

アキュムレータが空か、要素が足りない場合は、必要なサイズになるまで `T` を切り分け続ける必要があります。そのために、新しいアキュムレータで `Chunk` 型を再帰的に呼び出します。新しいアキュムレータには、これまでの `A` と、`T` の要素 `H` を入れます:

```typescript
type Chunk<T, N, A extends unknown[] = []> = T extends [infer H, ...infer T]
  ? A["length"] extends N
    ? never
    : Chunk<T, N, [...A, H]>
  : never;
```

再帰呼び出しは、アキュムレータのサイズが必要な `N` になるまで続きます。まさにそのとき、アキュムレータ `A` には適切なサイズですべての要素が入っています。これが結果に格納すべき最初のチャンクです。そこで、アキュムレータを入れた新しいタプルを返します:

```typescript
type Chunk<T, N, A extends unknown[] = []> = T extends [infer H, ...infer T]
  ? A["length"] extends N
    ? [A]
    : Chunk<T, N, [...A, H]>
  : never;
```

このままでは、タプル `T` の残りを無視してしまいます。そこで、結果の `[A]` にもう 1 つ再帰呼び出しを加え、アキュムレータを空にして同じ処理をやり直す必要があります:

```typescript
type Chunk<T, N, A extends unknown[] = []> = T extends [infer H, ...infer T]
  ? A["length"] extends N
    ? [A, Chunk<T, N>]
    : Chunk<T, N, [...A, H]>
  : never;
```

この再帰の魔法は、タプル `T` の要素がなくなるまで続きます。そのときは、アキュムレータに残っているものをそのまま返します。アキュムレータのサイズが `N` より小さい場合があるからです。この場合にアキュムレータを返さないと、要素が失われてしまいます。

```typescript
type Chunk<T, N, A extends unknown[] = []> = T extends [infer H, ...infer T]
  ? A["length"] extends N
    ? [A, Chunk<T, N>]
    : Chunk<T, N, [...A, H]>
  : [A];
```

要素 `H` が失われる場合がもう 1 つあります。アキュムレータが必要なサイズになったのに、推論した `H` を無視している場合です。チャンクから要素が抜け落ちるのは困ります。これを修正するには、アキュムレータのサイズが `N` のときに要素 `H` を忘れないようにします:

```typescript
type Chunk<T, N, A extends unknown[] = []> = T extends [infer H, ...infer T]
  ? A["length"] extends N
    ? [A, Chunk<[H, ...T], N>]
    : Chunk<T, N, [...A, H]>
  : [A];
```

この解答でいくつかのケースは解決しました。素晴らしいですね。しかし、`Chunk` 型の再帰呼び出しが（再帰のために）タプルの中のタプルの中のタプルを返す場合があります。これを解決するために、`Chunk<[H, ...T], N>` にスプレッドを加えましょう:

```typescript
type Chunk<T, N, A extends unknown[] = []> = T extends [infer H, ...infer T]
  ? A["length"] extends N
    ? [A, ...Chunk<[H, ...T], N>]
    : Chunk<T, N, [...A, H]>
  : [A];
```

すべてのテストに合格しました！ やった... 空のタプルという例外を除いては。これは単なるエッジケースなので、確認用の Conditional 型を加えればよいのです。基本ケースでアキュムレータが空なら空のタプルを返し、そうでなければ、これまでどおりアキュムレータ自体を返します:

```typescript
type Chunk<T, N, A extends unknown[] = []> = T extends [infer H, ...infer T]
  ? A["length"] extends N
    ? [A, ...Chunk<[H, ...T], N>]
    : Chunk<T, N, [...A, H]>
  : A[number] extends never
  ? []
  : [A];
```

lodash の `.chunk()` 関数を型システムで実装するのに必要なことは、これですべてです！

## 参考

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Generic Constraints](https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-constraints)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
- [Indexed Access Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)

---
id: 8987
title: Subsequence
lang: ja
level: medium
tags: union
origin: ghaiklor
---

## 課題

一意な要素からなる配列が与えられたとき、ありうるすべての部分列を返してください。

部分列とは、残りの要素の順序を変えずに、配列からいくつかの要素を削除して（または何も削除せずに）得られる列です。

例:

```typescript
type A = Subsequence<[1, 2]> // [] | [1] | [2] | [1, 2]
```

## 解答

これは本当に難しい課題でした。解いているうちに、よく似た別の課題 [Permutation](./medium-permutation.md) を思い出しました。そこでは、Variadic Tuple 型と再帰を使ってタプルを切り分けていました。とはいえ、この課題に集中して、順を追って解いていきましょう。

いつものように、実装すべき空の型から始めます:

```typescript
type Subsequence<T extends any[]> = any;
```

この課題はかなり大きそうなので、まず小さな作業に分けることを提案します。「分割統治」で進めれば、型の実装が簡単になります。

要素が 1 つだけのタプルがあるとします。その値を推論するには、Conditional 型を使えます:

```typescript
type Subsequence<T extends any[]> = T extends [infer I] ? never : never;
```

型パラメータ `T` が要素 1 つのタプルであれば、その要素は型パラメータ `I` に推論されます。こうしてタプルから要素を取得し、返すことができます:

```typescript
type Subsequence<T extends any[]> = T extends [infer I] ? I : never;
```

タプルに要素がない場合は、空のタプルを返せばよいのです:

```typescript
type Subsequence<T extends any[]> = T extends [infer I] ? I : [];
```

この型で、要素がないタプルと、要素が 1 つのタプルを扱えます。しかし、入力のタプルに要素をもう 1 つ加えると、難しくなります。この Conditional 型は 2 つ以上の要素を扱えないので、タプルの残りを型パラメータ `R` に推論しましょう:

```typescript
type Subsequence<T extends any[]> = T extends [infer I, ...infer R] ? I : [];
```

この時点で、入力のタプルを、型パラメータ `I` の 1 つの要素と、型パラメータ `R` の残りに分割しました。

課題の仕様によると、部分列はタプルとして返す必要があります。そこで、返す型 `I` をタプルで包みます:

```typescript
type Subsequence<T extends any[]> = T extends [infer I, ...infer R] ? [I] : [];
```

再帰がなければ部分列は 1 つだけですが、タプルの残りから得られる部分列も含める必要があります。そのために、`I` の要素を除いたタプルの残りに対して、同じ型を再帰的に呼び出します:

```typescript
type Subsequence<T extends any[]> = T extends [infer I, ...infer R]
  ? [I, ...Subsequence<R>]
  : [];
```

残っているのは、ほかの列もユニオン型の一部として加え、すべての可能性を得ることです:

```typescript
type Subsequence<T extends any[]> = T extends [infer I, ...infer R]
  ? [I, ...Subsequence<R>] | Subsequence<R>
  : [];
```

ここまでの内容をケースごとにまとめましょう:

- `T` が空のタプルの場合、Conditional 型は成立せず、空のタプルが返ります。
- `T` が要素 1 つのタプルの場合、Conditional 型が一致します。ただし、その要素は型パラメータ `I` に推論され、`R` は空のタプルになります。空のタプルで型を再帰的に呼び出すと、前の項目で述べたとおり、空のタプルが返ります。
- `T` に 2 つ以上の要素がある場合は、タプルをより小さなタプルに分割し、上の 2 つの基本ケースになるまで再帰的に渡します。結果はユニオン型としてまとめられます。

こうして、タプルの部分列を取得する型を実装できました。

## 参考

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Generic Constraints](https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-constraints)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
- [Union Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#union-types)

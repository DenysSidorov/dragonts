---
id: 296
title: Permutation
lang: ja
level: medium
tags: union
origin: ghaiklor
---

## 課題

Union 型を Union 型の値の順列を含む配列に変換する順列型を実装します。

```typescript
type perm = Permutation<'A' | 'B' | 'C'>; // ['A', 'B', 'C'] | ['A', 'C', 'B'] | ['B', 'A', 'C'] | ['B', 'C', 'A'] | ['C', 'A', 'B'] | ['C', 'B', 'A']
```

## 解答

お気に入りの課題の 1 つです。一見するととても複雑そうですが、そうではありません。

解答を理解するために、[「分割統治」アルゴリズム](https://en.wikipedia.org/wiki/Divide-and-conquer_algorithm)について説明します。ある問題の解き方が見つからないときは、その一部分の解き方を探してみましょう。すべての要素の順列を求めようとするのではなく、要素が 0 個か 1 個の場合から始めます。

`T` が `never` を受け取った場合は、空の配列を返すだけです。要素がなく、したがって順列もない、つまり空の配列ということです。そうでなければ、`T` には 1 つの要素が入っています。ご存じのとおり、1 つの要素の順列は、その要素自体です。これを Conditional 型で表しましょう:

```typescript
type Permutation<T> = T extends never ? [] : [T];
```

上の解答で、すでに 1 つのテストに合格しています。要素が 1 つだけのユニオンの順列を検証するテストです。計画どおりです。

では、2 つの要素の順列はどうやって求めるのでしょうか？ やはり「分割統治」です。たとえば `Permutation<‘A’ | ‘B’>` を求めたいとき、どうすればよいでしょうか？ 最初の要素 `A` を取り出し、ユニオンの残りの順列、ここでは `Permutation<‘B’>` を求めます。2 つ目の要素 `B` も同じです。要素 `B` を取り出し、`Permutation<‘A’>` を求めます。これは、もうやり方を知っていることです！

図にしてみましょう:

```text
Permutation<‘A’ | ‘B’> -> [‘A’, ...Permutation<‘B’>] + [‘B’, ...Permutation<‘A’>] -> [‘A’, ‘B’] + [‘B’, ‘A’]
```

つまり、どれだけ深く再帰しても、いつかは再帰の基本ケースで止まります。1 つの要素の順列を求める基本ケース、つまり答えがすでにわかっているケースです。

では、これを型システムでどう表せばよいでしょうか？ TypeScript の Conditional 型は、ユニオンに対して分配的です。`T` がユニオンのときに `T extends Some<T>` と書くと、TypeScript は実際にはユニオン `T` の各要素を取り出し、それぞれに条件を適用します。これを利用して、`T extends infer U ? U : never` という構文でユニオンを走査し、要素を取り出せます。こうすれば、再帰呼び出しから要素を除外できます。

ユニオンの要素がわかり、再帰から何を除外すべきかもわかったので、「分割統治」を実装できます。`[T]` の部分を、このアルゴリズムに置き換えましょう:

```typescript
type Permutation<T> = T extends never
  ? []
  : T extends infer U
  ? [U, ...Permutation<Exclude<T, U>>]
  : [];
```

解答はもうすぐです。理論上は動くはずなのですが、動きません。何がいけなかったのでしょうか？ 順列ではなく `never` が返ってきます。調べたところ、`T` を配列で包む必要があることがわかりました:

```typescript
type Permutation<T> = [T] extends [never]
  ? []
  : T extends infer U
  ? [U, ...Permutation<Exclude<T, U>>]
  : [];
```

残っているのは最も直感に反する部分で、正直なところ、何が起きているのか今でもわかっていません。このケースでは、`T extends infer U` という構文は私の予想どおりには動きません。型パラメータ `T` を別の型パラメータにコピーするだけで問題が解決したときは、本当に驚きました:

```typescript
type Permutation<T, C = T> = [T] extends [never]
  ? []
  : C extends infer U
  ? [U, ...Permutation<Exclude<T, U>>]
  : [];
```

## 参考

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)

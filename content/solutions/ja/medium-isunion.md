---
id: 1097
title: IsUnion
lang: ja
level: medium
tags: union
origin: ghaiklor
---

## 課題

入力の型 `T` を受け取り、`T` がユニオン型に解決されるかどうかを返す型 `IsUnion` を実装してください。

例:

```ts
type case1 = IsUnion<string> // false
type case2 = IsUnion<string | number> // true
type case3 = IsUnion<[string | number]> // false
```

## 解答

このような課題を見ると、いつももどかしくなります。このような型を実装するための一般的な解決策がないからです。使える組み込み型も、組み込みの機能もありません。

そこで、工夫して手持ちのものを使う必要があります。まず、ユニオンと、それが何を表すのかを考えることから始めましょう。

`string` のような単純な型を指定すると、それは `string` 以外のものにはなりません。一方、`string | number` のようなユニオンを指定すると、`string` と `number` が取りうる値の集合が得られます。

単純な型は複数の候補の集合を表しませんが、ユニオンは表します。単純な型を分配的に走査しても意味はありませんが、ユニオンなら意味があります。

これが、型がユニオンかどうかを見分けるための重要な違いです。ユニオンでない型 `T` を分配的に走査しても、何も変わりません。しかし、ユニオンであれば大きく変わります。

TypeScript には素晴らしい型の機能があります。Distributive Conditional 型です。`T` がユニオンのときに `T extends string ? true : false` という構文を書くと、条件が分配的に適用されます。大まかに言えば、ユニオンの各要素に別々の Conditional 型を適用するようなものです。

```typescript
type IsString<T> = T extends string ? true : false;

// For example, we provide type T = string | number
// It is the same as this
type IsStringDistributive = string extends string
  ? true
  : false | number extends string
  ? true
  : false;
```

言いたいことが見えてきましたか？ 型 `T` がユニオンなら、Distributive Conditional 型を使ってユニオンを分割し、入力の型 `T` と比較できます。同じであれば、ユニオンではありません。しかしユニオンの場合は、同じにはなりません。`string` は `string | number` を extends せず、`number` も `string | number` を extends しないからです。

それでは、さっそく実装を始めましょう！ まず入力の型 `T` のコピーを作り、入力の型 `T` を変更せずに保てるようにします。後で両者を比較します。

```typescript
type IsUnion<T, C = T> = never;
```

Conditional 型を適用すると、分配的な動作になります。Conditional 型の「true」の分岐の中では、ユニオンの各要素が得られます。

```typescript
type IsUnion<T, C = T> = T extends C ? never : never;
```

ここで最も重要なのは、要素を元の入力の型 `T` と比較することです。両者が同じであれば、分配的な走査は行われていません。つまりユニオンではないので `false` です。そうでなければ、分配的な走査が行われ、ユニオンの 1 つの要素をユニオン自体と比較していることになります。つまりユニオンなので `true` です。

```typescript
type IsUnion<T, C = T> = T extends C ? ([C] extends [T] ? false : true) : never;
```

完成です！ わかりやすくするために、Distributive Conditional 型の「true」の分岐で、`[C]` と `[T]` に何が入っているかを示します。

`string` のようにユニオンでないものを渡すと、両者には同じ型が入っています。つまりユニオンではないので、`false` を返します。

```typescript
[T] = [string][C] = [string];
```

しかし、`string | number` のようなユニオンを渡すと、両者には異なる型が入ります。コピーの `C` にはユニオンを含むタプルが、`T` には Distributive Conditional 型によってタプルのユニオンが入ります。つまり、ユニオンだということです。

```typescript
[T] = [string] | [number]
[C] = [string | number]
```

## 参考

- [Union Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#union-types)
- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Distributive Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#distributive-conditional-types)
- [Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-1-3.html#tuple-types)

---
id: 1367
title: Remove Index Signature
lang: ja
level: medium
tags: object-keys
origin: ghaiklor
---

## 課題

オブジェクト型からインデックスシグネチャを除外する `RemoveIndexSignature<T>` を実装してください。

例:

```ts
type Foo = {
  [key: string]: any
  foo(): void
}

type A = RemoveIndexSignature<Foo> // expected { foo(): void }
```

## 解答

ここではオブジェクトを扱います。後で Mapped 型を使うことになるでしょう。しかしまずは、問題文を詳しく見て、要件を理解しましょう。

オブジェクト型からインデックスシグネチャを取り除くよう求められています。それはどのように見えるのでしょうか？ `keyof` 演算子を使えば確認できます。

たとえば、「Bar」という型に `keyof` を使うと、次のようになります:

```typescript
type Bar = { [key: number]: any; bar(): void }; // number | “bar”
```

面白いことに、オブジェクトの通常のキーは文字列の型リテラルとして表されています。一方、インデックスシグネチャは `number` や `string` のような型になっています。

ここから、型リテラルではないキーを取り除けばよいという考えに至ります。では、型が型リテラルかどうかは、どうすれば確認できるでしょうか？ 集合の性質を利用し、ある集合が別の集合の部分集合かどうかを確認できます。たとえば、型リテラル「foo」は string を extends しますが、その逆は成り立ちません。「foo」は string 全体を表すには狭すぎるからです。

```typescript
"foo" extends string // true
string extends "foo" // false
```

これを利用して、string と number を取り除き、型リテラルだけを残す型を作りましょう。まず `string` の場合を確認します:

```typescript
type TypeLiteralOnly<T> = string extends T ? never : never;
```

`T` が `string` の場合、条件は `true` と評価されます。`string` だったらどうするでしょうか？ `never` 型を返してスキップします。そうでなければ、`number` 型について同じ確認をしましょう:

```typescript
type TypeLiteralOnly<T> = string extends T
  ? never
  : number extends T
  ? never
  : never;
```

`T` が `string` でも `number` でもない場合はどうでしょうか？ それは型リテラルだということなので、呼び出し元に返します:

```typescript
type TypeLiteralOnly<T> = string extends T
  ? never
  : number extends T
  ? never
  : T;
```

これで、インデックスシグネチャを取り除き、型リテラルだけを返すラッパーができました。これを各キーに適用するには、どうすればよいでしょうか？ Mapped 型を使います！

まず、型のコピーを作りましょう:

```typescript
type RemoveIndexSignature<T> = { [P in keyof T]: T[P] };
```

キーを走査しながら、ラッパーを使って再マッピングできます。各キーに対して `TypeLiteralOnly` を呼び出します:

```typescript
type RemoveIndexSignature<T> = { [P in keyof T as TypeLiteralOnly<P>]: T[P] };
```

こうして、キーを走査しながらインデックスシグネチャを取り除き、型リテラルだけを残せます。

```typescript
type TypeLiteralOnly<T> = string extends T
  ? never
  : number extends T
  ? never
  : T;
type RemoveIndexSignature<T> = { [P in keyof T as TypeLiteralOnly<P>]: T[P] };
```

## 参考

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Key remapping via as](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html#key-remapping-via-as)

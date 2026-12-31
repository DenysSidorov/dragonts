---
id: 2688
title: StartsWith
lang: ja
level: medium
tags: template-literal
origin: ghaiklor
---

## 課題

2 つの正確な文字列型を受け取り、`T` が `U` で始まるかどうかを返す `StartsWith<T, U>` を実装してください

例

```typescript
type a = StartsWith<'abc', 'ac'> // expected to be false
type b = StartsWith<'abc', 'ab'> // expected to be true
type c = StartsWith<'abc', 'abcd'> // expected to be false
```

## 解答

TypeScript の Template Literal 型を知っていれば、解答はとても明らかです。`any` 型を持つ最初の型から始めましょう:

```typescript
type StartsWith<T, U> = any;
```

入力の型パラメータ `T` が `U` の文字列リテラルで始まるかどうかを確認する必要があります。もっと簡単に、まずは Conditional 型で `T` が `U` かどうかだけを確認します:

```typescript
type StartsWith<T, U> = T extends `${U}` ? never : never;
```

入力の型パラメータ `T` が型パラメータ `U` と同じであれば、Conditional 型の真の分岐に入ります。しかし、両者が等しい必要はありません。`U` で始まるかどうかを確認すればよいのです。言い換えると、リテラル型で `U` の後ろに何があってもかまいません。そこで、そこに `any` 型を使います:

```typescript
type StartsWith<T, U> = T extends `${U}${any}` ? never : never;
```

型 `T` が、`U` で始まる文字列のパターンに一致する場合は、`true` リテラル型を返します。そうでなければ `false` を返します:

```typescript
type StartsWith<T, U> = T extends `${U}${any}` ? true : false;
```

すべてのテストケースに合格しましたが、「Type ‘U’ is not assignable to type ‘string | number | bigint | boolean | null | undefined’.」というコンパイルエラーがまだ出ています。`U` が文字列であることを示す制約をジェネリクスに加えていないからです。加えましょう:

```typescript
type StartsWith<T, U extends string> = T extends `${U}${any}` ? true : false;
```

## 参考

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Generic Constraints](https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-constraints)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/2/template-literal-types.html)

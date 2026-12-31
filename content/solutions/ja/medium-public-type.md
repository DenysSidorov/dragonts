---
id: 28333
title: PublicType
lang: ja
level: medium
tags: template-literal mapped-type
origin: ghaiklor
---

## 課題

与えられた型 `T` から、`_` で始まるキーを取り除いてください。

## 解答

ここでは、`_key` の形のキーを除いた新しいオブジェクト型を返す必要があります。これは [Mapped 型](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)を使うべきだというヒントです。オブジェクトの各プロパティをマッピングし、`_key` の形かどうかを確認する必要があります。そうであれば、取り除きます。

基本の形から始めて、同じオブジェクトを組み立てましょう:

```ts
type PublicType<T extends object> = { [P in keyof T]: T[P] };
```

ここでは、`T` のすべてのキーを走査して型 `P` にマッピングし、新しいオブジェクト型のキーにしています。値の型は `T[P]` の型です。

こうしてすべてのキーを走査しますが、関係のないキーは取り除く必要があります。そのためには、[「as」構文でキーの型を再マッピング](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#key-remapping-in-mapped-types)し、キーが `_` で始まるかどうかを [Template Literal の構文で](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)確認します:

```ts
type PublicType<T extends object> = {
  [P in keyof T as P extends `_${any}` ? never : P]: T[P];
};
```

`T` のすべてのプロパティをマッピングし、プロパティが `_ + K` であればキーとして `never` 型を、そうでなければキー自体を返します。こうしてプロパティを取り除き、求めるオブジェクト型が得られます。

## 参考

- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Index Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Key remapping in mapped types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#key-remapping-in-mapped-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)

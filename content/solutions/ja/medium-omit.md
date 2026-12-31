---
id: 3
title: Omit
lang: ja
level: medium
tags: union built-in
origin: ghaiklor
---

## 課題

組み込みの型ユーティリティ`Omit<T, K>`を使用せず、`T`のプロパティから`K`を削除する型を実装します。

例えば

```ts
interface Todo {
  title: string
  description: string
  completed: boolean
}

type TodoPreview = MyOmit<Todo, 'description' | 'title'>

const todo: TodoPreview = {
  completed: false,
}
```

## 解答

ここでは、指定されたキーを除いた新しいオブジェクト型を返す必要があります。これは明らかに、[Mapped 型](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)を使うべきだというヒントです。オブジェクトの各プロパティをマッピングし、新しい型を組み立てる必要があります。

基本の形から始めて、同じオブジェクトを組み立てましょう:

```ts
type MyOmit<T, K> = { [P in keyof T]: T[P] };
```

ここでは、`T` のすべてのキーを走査して型 `P` にマッピングし、新しいオブジェクト型のキーにしています。値の型は `T[P]` の型です。

こうしてすべてのキーを走査しますが、関係のないキーは取り除く必要があります。そのためには、[「as」構文でキーの型を再マッピング](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#key-remapping-in-mapped-types)します:

```ts
type MyOmit<T, K> = { [P in keyof T as P extends K ? never : P]: T[P] };
```

`T` のすべてのプロパティをマッピングし、プロパティがユニオン `K` に含まれる場合はキーとして「never」型を、そうでなければキー自体を返します。こうしてプロパティを取り除き、求めるオブジェクト型が得られます。

## 参考

- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Index Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Key remapping in mapped types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#key-remapping-in-mapped-types)

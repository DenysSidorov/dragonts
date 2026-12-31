---
id: 5117
title: Without
lang: ja
level: medium
tags: union array
origin: ghaiklor
---

## 課題

Lodash.without の型バージョンを実装してください。Without<T, U> は配列 T と、数値または配列の U を受け取り、U の要素を除いた配列を返します。

```ts
type Res = Without<[1, 2], 1>; // expected to be [2]
type Res1 = Without<[1, 2, 4, 1, 5], [1, 2]>; // expected to be [4, 5]
type Res2 = Without<[2, 3, 2, 3, 2, 3, 2, 3], [2, 3]>; // expected to be []
```

## 解答

これは本当に面白い課題でした。タプルから要素を取り除ける型を実装する必要があります。最初の型から始めます:

```typescript
type Without<T, U> = any;
```

タプルの特定の要素を扱う必要があるので、推論を使って、特定の要素とタプルの残りを取得します:

```typescript
type Without<T, U> = T extends [infer H, ...infer T] ? never : never;
```

タプルから要素を取得したので、それが型 `U` かどうかを確認できます。要素を結果に加えるかどうかを決めるために、この確認が必要です:

```typescript
type Without<T, U> = T extends [infer H, ...infer T]
  ? H extends U
    ? never
    : never
  : never;
```

入力の型 `U` を「extends」している場合は、結果の型には必要ないということです。そこで、それをスキップし、それを除いたタプルを返します。ただし、ほかの要素も処理する必要があるので、空のタプルではなく、`Without` を再び再帰的に呼び出したタプルを返します:

```typescript
type Without<T, U> = T extends [infer H, ...infer T]
  ? H extends U
    ? [...Without<T, U>]
    : never
  : never;
```

こうして、`T` の中で `U` として指定されたものをすべてスキップします。一方、要素をスキップすべきでないと判定された場合は、その要素を含むタプルを返します:

```typescript
type Without<T, U> = T extends [infer H, ...infer T]
  ? H extends U
    ? [...Without<T, U>]
    : [H, ...Without<T, U>]
  : never;
```

対処すべき最後の `never` 型が残っています。Variadic Tuple 型を扱い、それを展開しているので、`never` の代わりに空のタプルを返さなければなりません:

```typescript
type Without<T, U> = T extends [infer H, ...infer T]
  ? H extends U
    ? [...Without<T, U>]
    : [H, ...Without<T, U>]
  : [];
```

`U` がプリミティブ型として指定された場合に動く解答ができました。しかし、この課題には、数値のタプルとして指定される場合もあります。これに対応するには、`H extends U` の型 `U` を、その場合を確認する Conditional 型に拡張します。

`U` が数値のタプルであれば、その中のすべての要素をユニオンとして返し、そうでなければ `U` をそのまま返します:

```typescript
type Without<T, U> = T extends [infer H, ...infer T]
  ? H extends (U extends number[] ? U[number] : U)
    ? [...Without<T, U>]
    : [H, ...Without<T, U>]
  : [];
```

おめでとうございます！ lodash の `.without()` メソッドを型システムで実装できました。

## 参考

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)

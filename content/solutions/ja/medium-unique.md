---
id: 5360
title: Unique
lang: ja
level: medium
tags: array
origin: ghaiklor
---

## 課題

Lodash.uniq の型バージョンを実装してください。Unique<T> は配列 T を受け取り、重複する値を除いた配列 T を返します。

```ts
type Res = Unique<[1, 1, 2, 2, 3, 3]>; // expected to be [1, 2, 3]
type Res1 = Unique<[1, 2, 3, 4, 4, 5, 6, 7]>; // expected to be [1, 2, 3, 4, 5, 6, 7]
type Res2 = Unique<[1, "a", 2, "b", 2, "a"]>; // expected to be [1, "a", 2, "b"]
type Res3 = Unique<[string, number, 1, "a", 1, string, 2, "b", 2, number]>; // expected to be [string, number, 1, "a", 2, "b"]
type Res4 = Unique<[unknown, unknown, any, any, never, never]>; // expected to be [unknown, any, never]
```

## 解答

この課題では、lodash の `.uniq()` 関数を型システムで実装する必要があります。型は、要素のタプルである型パラメータを 1 つ受け取ります。そこから重複を取り除き、一意な要素だけを残す必要があります。

最初の型から始めます:

```typescript
type Unique<T> = any;
```

要素がタプルの中で一意かどうかを確認するには、まずその要素を取得する必要があります。そのために、Conditional 型の中で推論を使います。

ただし、逆の順序で行います。期待される結果での、一意な要素の順序に注目してください。`[infer H, ...infer T]` とすると、最終的な結果の順序が正しくなりません。そこで、タプルの最後の要素を対象とし、残りを先頭側に入れます:

```typescript
type Unique<T> = T extends [...infer H, infer T] ? never : never;
```

型パラメータ `T` に要素が入ったので、何を確認すればよいでしょうか？ 要素 `T` が、タプルのもう一方の部分、つまり先頭側に存在するかどうかです:

```typescript
type Unique<T> = T extends [...infer H, infer T]
  ? T extends H[number]
    ? never
    : never
  : never;
```

`T extends H[number]` という Conditional 型で、型 `T` が `H` の要素のユニオンに存在するかを確認できます。存在すれば、`T` は重複しているので、スキップする必要があります。つまり、先頭側に残っているものを返すだけです:

```typescript
type Unique<T> = T extends [...infer H, infer T]
  ? T extends H[number]
    ? [...Unique<H>]
    : never
  : never;
```

先頭側に存在しなければ、一意な要素です！ この場合は、タプルに `T` を含めます:

```typescript
type Unique<T> = T extends [...infer H, infer T]
  ? T extends H[number]
    ? [...Unique<H>]
    : [...Unique<H>, T]
  : never;
```

最後は、入力の型パラメータ `T` がタプルに一致しない場合です。ここでは、再帰呼び出しのスプレッドを壊さないように、空のタプルを返すだけです:

```typescript
type Unique<T> = T extends [...infer H, infer T]
  ? T extends H[number]
    ? [...Unique<H>]
    : [...Unique<H>, T]
  : [];
```

こうして、一意な要素だけのタプルを返す型を実装できました。

## 参考

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)

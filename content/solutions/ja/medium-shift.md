---
id: 3062
title: Shift
lang: ja
level: medium
tags: array
origin: ghaiklor
---

## 課題

`Array.shift` の型バージョンを実装する

例えば：

```typescript
type Result = Shift<[3, 2, 1]>; // [2, 1]
```

## 解答

タプルの操作に焦点を当てた、もう 1 つの課題です。今回は、タプルの先頭の要素と「もう一方」の部分、つまり末尾を分ける必要があります。最初の型から始めます:

```typescript
type Shift<T> = any;
```

タプルの最初の要素と残りを取得するには、Conditional 型の中で推論を使えます:

```typescript
type Shift<T> = T extends [infer _, ...infer T] ? never : never;
```

最初の要素は気にしないので、`_` という名前にしています。一方、タプルの残りは重要です。これがまさに、先頭を取り除いたタプルだからです。そこで、Conditional 型の真の分岐からそれを返します:

```typescript
type Shift<T> = T extends [infer _, ...infer T] ? T : never;
```

型パラメータ `T` が先頭と末尾のパターンに一致しない場合は、取り除くものがないので、空のタプルを返します:

```typescript
type Shift<T> = T extends [infer _, ...infer T] ? T : [];
```

## 参考

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)

---
id: 4179
title: Flip
lang: ja
level: medium
tags: object-keys
origin: ghaiklor
---

## 課題

`just-flip-object` の型を実装してください。例:

```typescript
Flip<{ a: "x", b: "y", c: "z" }>; // {x: 'a', y: 'b', z: 'c'}
Flip<{ a: 1, b: 2, c: 3 }>; // {1: 'a', 2: 'b', 3: 'c'}
Flip<{ a: false, b: true }>; // {false: 'a', true: 'b'}
```

ネストしたオブジェクトや、配列のようにオブジェクトのキーになれない値に対応する必要はありません

## 解答

基本の形から始めて、同じオブジェクトを組み立てます。ただし、値を返す代わりにキー自体を返します。

```ts
type Flip<T> = { [P in keyof T]: P };
// {key: key, ...}
```

次に、[「as」構文](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#key-remapping-in-mapped-types)を使って、生成した型のキーをその値に置き換えましょう:

```ts
type Flip<T> = {
  [P in keyof T as T[P] extends AllowedTypes ? T[P] : never]: P;
};
// {value: key, ...}
```

補助型の `AllowedTypes` には、オブジェクトのキーとして使えるすべての型を含める必要があります。テストケースを見ると、string、number、boolean をキーとして使えることがわかります。

```ts
type AllowedTypes = string | number | boolean;
```

これでも、すべてのテストに合格するわけではありません。オブジェクトのキーは文字列型にしかなれないからです。そこで、キーを文字列に変換する必要があります。

```ts
type Flip<T> = {
  [P in keyof T as T[P] extends AllowedTypes ? `${T[P]}` : never]: P;
};
```

## 参考

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Key remapping in mapped types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#key-remapping-in-mapped-types)
- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)

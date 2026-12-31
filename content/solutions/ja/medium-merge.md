---
id: 599
title: Merge
lang: ja
level: medium
tags: object
origin: ghaiklor
---

## 課題

2 つの型をマージして新しい型を作ります。2 つ目に指定した型のキーは 1 つ目の型のキーを上書きします。

例えば

```ts
type foo = {
  name: string;
  age: string;
}
type coo = {
  age: number;
  sex: string
}

type Result = Merge<foo,coo>; // expected to be {name: string, age: number, sex: string}
```

## 解答

この課題は[「append to object」](./medium-append-to-object.md)の課題を思い出させます。そこでは、ユニオン演算子を使って、オブジェクトと文字列からすべてのプロパティを集めました。

ここでも同じ手法を使って、両方のオブジェクトからすべてのプロパティ名を集められます。こうして Mapped 型は両方のオブジェクトのプロパティを持つようになります:

```typescript
type Merge<F, S> = { [P in keyof F | keyof S]: never };
```

両方のオブジェクトのプロパティ名が得られたので、値の型を取得していきます。`S` のほうが優先順位が高く、`F` の値の型を上書きできるので、`S` から始めます。ただし、そのプロパティが `S` に存在するかも確認する必要があります:

```typescript
type Merge<F, S> = {
  [P in keyof F | keyof S]: P extends keyof S ? S[P] : never;
};
```

`S` にプロパティがなければ、`F` に存在するかを確認し、存在すればそこから値の型を取得します:

```typescript
type Merge<F, S> = {
  [P in keyof F | keyof S]: P extends keyof S
    ? S[P]
    : P extends keyof F
    ? F[P]
    : never;
};
```

こうして、`S` を優先して 2 つのオブジェクトをマージできました。

## 参考

- [Union Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#union-types)
- [keyof and Lookup Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-2-1.html#keyof-and-lookup-types)
- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)

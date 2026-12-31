---
id: 645
title: Diff
lang: ja
level: medium
tags: object
origin: ghaiklor
---

## 課題

`O` と `O1` の差を表す `Object` を返却します。

## 解答

この課題ではオブジェクトを操作する必要があることがわかります。Mapped 型が助けになる可能性が高そうです。

両方のオブジェクトのプロパティのユニオンを走査する Mapped 型から始めましょう。差分を計算する前に、両方のオブジェクトからすべてのプロパティを集める必要があるからです。

```typescript
type Diff<O, O1> = { [P in keyof O | keyof O1]: never };
```

プロパティを走査するとき、そのプロパティが `O` と `O1` のどちらに存在するかを確認する必要があります。そこで、値の型をどちらから取得すべきかを判断する Conditional 型を加えます。

```typescript
type Diff<O, O1> = {
  [P in keyof O | keyof O1]: P extends keyof O
    ? O[P]
    : P extends keyof O1
    ? O1[P]
    : never;
};
```

いいですね！ 両方のオブジェクトのすべてのプロパティを合わせたオブジェクトができました。最後に残っているのは、両方のオブジェクトに存在するプロパティを取り除くことです。

両方のオブジェクトに存在するプロパティは、どうすれば取得できるでしょうか？ 交差型です！ 交差型を求め、Mapped 型の `P` から除外します。

```typescript
type Diff<O, O1> = {
  [P in keyof O | keyof O1 as Exclude<P, keyof O & keyof O1>]: P extends keyof O
    ? O[P]
    : P extends keyof O1
    ? O1[P]
    : never;
};
```

## 参考

- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Key remapping in Mapped Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#key-remapping-in-mapped-types)
- [Union Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#union-types)
- [Intersection Types](https://www.typescriptlang.org/docs/handbook/2/objects.html#intersection-types)
- [Index Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [keyof and Lookup Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-2-1.html#keyof-and-lookup-types)

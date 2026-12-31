---
id: 62
title: Type Lookup
lang: ja
level: medium
tags: union map
origin: ghaiklor
---

## 課題

Union 型から特定の型を属性を使って取得したいことがあります。

この課題では、`Cat | Dog` という Union 型に共通する `type` というフィールドを使って、対応する型を取得します。つまり、以下の例のように、 `LookUp<Dog | Cat, 'dog'>` の場合は `Dog` を、`LookUp<Dog | Cat, 'cat'>` の場合は `Cat` を取得することになります。

```ts
interface Cat {
  type: 'cat'
  breeds: 'Abyssinian' | 'Shorthair' | 'Curl' | 'Bengal'
}

interface Dog {
  type: 'dog'
  breeds: 'Hound' | 'Brittany' | 'Bulldog' | 'Boxer'
  color: 'brown' | 'white' | 'black'
}

type MyDog = LookUp<Cat | Dog, 'dog'> // expected to be `Dog`
```

## 解答

最初は、説明がたくさん必要な大がかりな解答になると思っていましたが、特別なことは何もありませんでした。

TypeScript の [Conditional 型](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-2-8.html#conditional-types)を使えば、型が特定の形（と言ってよければ）に代入できるかどうかを確認できることは、すでに知っています。

それでは、`U` が `{ type: T }` に代入できるかを確認しましょう:

```ts
type LookUp<U, T> = U extends { type: T } ? U : never;
```

なお、TypeScript の Conditional 型は[分配的](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-2-8.html#distributive-conditional-types)である点に注意してください。ユニオンの各要素が、この条件に照らして確認されます。

## 参考

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Distributive Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#distributive-conditional-types)

---
id: 2852
title: OmitByType
lang: ja
level: medium
tags: object
origin: ghaiklor
---

## 課題

`T` から、型が `U` に代入できないプロパティの集合を選び出してください。

例

```typescript
type OmitBoolean = OmitByType<{
  name: string
  count: number
  isReadonly: boolean
  isEnable: boolean
}, boolean> // { name: string; count: number }
```

## 解答

この課題の例から、Mapped 型を扱う必要があることがすでにわかります。あるオブジェクト型から、その部分集合となる別のオブジェクト型を作る必要があります。

実装すべき空の型から始めます:

```typescript
type OmitByType<T, U> = any;
```

目標は部分集合を作ることなので、オブジェクト全体のコピーから始めましょう。Mapped 型を使った定番の実装です:

```typescript
type OmitByType<T, U> = { [P in keyof T]: T[P] };
```

ここでは、型パラメータ `T` のすべてのプロパティを列挙し、作成した新しいオブジェクト型に入れています。こうしてコピーができます。

次に、一部のプロパティを何とかして取り除く必要があります。そのためには、キーの再マッピングを使えます。値の型が、指定された型と一致するかを確認する必要があります:

```typescript
type OmitByType<T, U> = {
  [P in keyof T as T[P] extends U ? never : never]: T[P];
};
```

値の型が型パラメータ `U` で指定された型と一致する場合は、`never` 型を返す必要があります。こうすると、そのプロパティは新しいオブジェクトに含まれません。型が一致しない場合は、プロパティをそのまま返します:

```typescript
type OmitByType<T, U> = { [P in keyof T as T[P] extends U ? never : P]: T[P] };
```

## 参考

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Key Remapping via as](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html#key-remapping-via-as)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)

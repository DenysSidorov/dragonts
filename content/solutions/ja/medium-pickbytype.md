---
id: 2595
title: PickByType
lang: ja
level: medium
tags: object
origin: ghaiklor
---

## 課題

`T` から、型が `U` に代入できるプロパティの集合を選び出してください。

例

```typescript
type OnlyBoolean = PickByType<{
  name: string
  count: number
  isReadonly: boolean
  isEnable: boolean
}, boolean> // { isReadonly: boolean; isEnable: boolean; }
```

## 解答

この課題では、オブジェクトを走査して、`U` に代入できるフィールドだけを残す必要があります。Mapped 型から始めるべきなのは明らかです。

そこで、`T` のすべてのキーをコピーするオブジェクトを作ることから始めます:

```typescript
type PickByType<T, U> = { [P in keyof T]: T[P] };
```

まず `T` からすべてのキーを取得し、走査します。繰り返しのたびに、TypeScript はキーを型 `P` に割り当てます。キーがあれば、Lookup 型 `T[P]` で値の型を取得できます。

走査にフィルターをかければ、`U` に代入できるものだけを見つけられます。ここで言う「フィルター」とは、キーの再マッピングのことです。キーの再マッピングを適用し、それが必要なキーかどうかを確認できます:

```typescript
type PickByType<T, U> = {
  [P in keyof T as T[P] extends U ? never : never]: T[P];
};
```

`as` キーワードに注目してください。これはキーの再マッピングの始まりを示すキーワードです。その後ろに、値の型を確認する Conditional 型を書けます。値の型が型 `U` に代入できる場合は、キーをそのまま返します。値の型が `U` に代入できない場合は、`never` のままにします:

```typescript
type PickByType<T, U> = { [P in keyof T as T[P] extends U ? P : never]: T[P] };
```

こうして、値の型によってキーを絞り込む型ができました。

## 参考

- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Key remapping via as](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html#key-remapping-via-as)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [keyof and Lookup Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-2-1.html#keyof-and-lookup-types)

---
id: 2946
title: ObjectEntries
lang: ja
level: medium
tags: object-keys
origin: ghaiklor
---

## 課題

`Object.entries` の型バージョンを実装してください

例

```typescript
interface Model {
  name: string;
  age: number;
  locations: string[] | null;
}
type modelEntries = ObjectEntries<Model> // ['name', string] | ['age', number] | ['locations', string[] | null];
```

## 解答

問題を見ると、[Mapped 型](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)を使ってオブジェクトの各キーを走査し、キーごとに `[key, typeof key]` を生成するのがよさそうです。

```ts
type ObjectEntries<T> = { [P in keyof T]: [P, T[P]] };
// { key: [key, typeof key], ... }
```

最後に、生成した型をユニオンに変換するために、末尾に `keyof T` を付けるだけです。

```ts
type ObjectEntries<T> = { [P in keyof T]: [P, T[P]] }[keyof T];
// [key, typeof key] | ...
```

`keyof T` を付けると、なぜユニオンが生成されるのでしょうか？ 次のようなオブジェクトがあるとします:

```ts
const obj = {
  foo: "bar",
};
```

`foo` プロパティにアクセスするには、ドット演算子（`obj.foo`）または角括弧の構文（`obj["foo"]`）を使えます。

上の解答でも、同じ手法を使っています。`keyof T` は `T` に存在するどのキーにもなりうるので、TypeScript はありうるすべての結果を生成し、それらをユニオン型にします。

問題に戻ると、いくつかのテストケースに合格していることがわかります。失敗したテストケースをよく見ると、次のことがわかります:

- 省略可能なキーはすべて必須に変換する必要があります。これは「マッピング修飾子」を使えば実現できます。
- `Partial` 型は型に undefined を加えるので、それに対処する必要があります。

```ts
type HandleUndefined<F, S extends keyof F> = F[S] extends infer R | undefined
  ? R
  : F[S];
type ObjectEntries<T> = {
  [P in keyof T]-?: [P, HandleUndefined<T, P>];
}[keyof T];
```

## 参考

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Mapping Modifiers](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html#mapping-modifiers)

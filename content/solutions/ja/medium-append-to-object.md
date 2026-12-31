---
id: 527
title: Append to Object
lang: ja
level: medium
tags: object-keys
origin: ghaiklor
---

## 課題

インターフェースに新しいフィールドを追加する型を実装します。この型は、3 つの引数を受け取り、新しいフィールドを持つオブジェクトを出力しなければなりません。

例えば、

```ts
type Test = { id: '1' };
type Result = AppendToObject<Test, 'value', 4>; // expected to be { id: '1', value: 4 }
```

## 解答

TypeScript でオブジェクトやインターフェースを変更しようとするとき、たいていは交差型が役立ちます。この課題も例外ではありません。`T` 全体に、新しいプロパティを持つオブジェクトを加える型を書いてみました:

```typescript
type AppendToObject<T, U, V> = T & { [P in U]: V };
```

残念ながら、この解答はテストを満たしません。テストが期待しているのは、交差型ではなく平坦な型です。そのため、すべてのプロパティに新しいプロパティを加えたオブジェクト型を返す必要があります。まず `T` のプロパティをマッピングします:

```typescript
type AppendToObject<T, U, V> = { [P in keyof T]: T[P] };
```

次に、`T` のプロパティに新しいプロパティ `U` を加える必要があります。簡単です。コツは、`in` 演算子にユニオンを渡してもかまわないということです:

```typescript
type AppendToObject<T, U, V> = { [P in keyof T | U]: T[P] };
```

こうすると、`T` のすべてのプロパティに `U` のプロパティを加えたものが得られます。まさに必要なものです。`U` に制約を加えて、細かいエラーを修正しましょう:

```typescript
type AppendToObject<T, U extends string, V> = { [P in keyof T | U]: T[P] };
```

TypeScript がまだ扱えないのは、`P` が `T` に存在しない可能性があることだけです。`P` は `T` と `U` のユニオンだからです。この場合を扱い、`P` が `T` のものなら `T[P]` を取得し、そうでなければ `V` を渡します:

```typescript
type AppendToObject<T, U extends string, V> = {
  [P in keyof T | U]: P extends keyof T ? T[P] : V;
};
```

## 参考

- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Union Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#union-types)

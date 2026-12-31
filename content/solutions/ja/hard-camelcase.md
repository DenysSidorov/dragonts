---
id: 114
title: CamelCase
lang: ja
level: hard
tags: template-literal
origin: ghaiklor
---

## 課題

`snake_case` 文字列を `camelCase` に変換する `CamelCase <T>` を実装します。

例えば

```ts
type camelCase1 = CamelCase<'hello_world_with_types'> // expected to be 'helloWorldWithTypes'
type camelCase2 = CamelCase<'HELLO_WORLD_WITH_TYPES'> // expected to be same as previous one
```

## 解答

文字列の各部分を推論するために使える共通のパターンがあります。ハイフンです。ハイフンより前をすべて先頭（head）、ハイフンより後ろをすべて末尾（tail）とします。この 2 つを推論しましょう。

```typescript
type CamelCase<S> = S extends `${infer H}-${infer T}` ? never : never;
```

そのようなパターンがない場合はどうするでしょうか？ 入力の文字列をそのまま返します。

```typescript
type CamelCase<S> = S extends `${infer H}-${infer T}` ? never : S;
```

パターンがある場合は、ハイフンを取り除いて末尾の先頭文字を大文字にする必要があります。また、処理すべき部分文字列がほかにもあるかもしれないので、再帰的に行います。

```typescript
type CamelCase<S> = S extends `${infer H}-${infer T}`
  ? `${H}${CamelCase<Capitalize<T>>}`
  : S;
```

ここでの問題は、末尾がすでに大文字で始まっている場合を扱っていないことです。末尾を、先頭を大文字にした末尾に代入できるかどうかを確認すれば解決できます。

```typescript
type CamelCase<S> = S extends `${infer H}-${infer T}`
  ? T extends Capitalize<T>
    ? never
    : `${H}${CamelCase<Capitalize<T>>}`
  : S;
```

末尾がすでに大文字で始まっていたらどうするでしょうか？ ハイフンを残して、その部分をスキップします。もちろん、これも再帰的に行う必要があります。

```typescript
type CamelCase<S> = S extends `${infer H}-${infer T}`
  ? T extends Capitalize<T>
    ? `${H}-${CamelCase<T>}`
    : `${H}${CamelCase<Capitalize<T>>}`
  : S;
```

Template Literal 型を「camelCase」にできる型が完成しました。いいですね！

## 参考

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)

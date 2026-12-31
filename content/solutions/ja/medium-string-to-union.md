---
id: 531
title: String to Union
lang: ja
level: medium
tags: union string
origin: ghaiklor
---

## 課題

受け取った文字列を Union 型に変換する型を実装します。

例えば

```ts
type Test = '123';
type Result = StringToUnion<Test>; // expected to be "1" | "2" | "3"
```

## 解答

この課題では、各文字を走査してユニオンに加える必要があります。文字を走査するのは簡単なので、そこから始めましょう。文字列の 2 つの部分、最初の文字と残りを推論するだけです:

```typescript
type StringToUnion<T extends string> = T extends `${infer C}${infer T}`
  ? never
  : never;
```

ここでは 2 つの型パラメータ `C` と `T`（それぞれ文字と残り）が得られます。文字の走査を続けるには、残りを渡して型を再帰的に呼び出す必要があります:

```typescript
type StringToUnion<T extends string> = T extends `${infer C}${infer T}`
  ? StringToUnion<T>
  : never;
```

残っているのはユニオンだけです。最初の文字をユニオンに加える必要があります。基本ケースで `StringToUnion` は `C | never` を返すので、`C` とのユニオンを加えるだけです:

```typescript
type StringToUnion<T extends string> = T extends `${infer C}${infer T}`
  ? C | StringToUnion<T>
  : never;
```

## 参考

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)
- [Union Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#union-types)

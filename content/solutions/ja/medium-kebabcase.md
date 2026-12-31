---
id: 612
title: KebabCase
lang: ja
level: medium
tags: template-literal
origin: ghaiklor
---

## 課題

キャメルケースもしくはパスカルケースの文字列を、ケバブケースに置換する型を実装します。

`FooBarBaz` -> `foo-bar-baz`

例えば

```ts
type FooBarBaz = KebabCase<"FooBarBaz">;
const foobarbaz: FooBarBaz = "foo-bar-baz";

type DoNothing = KebabCase<"do-nothing">;
const doNothing: DoNothing = "do-nothing";
```

## 解答

この課題は[「CamelCase」](./hard-camelcase.md)の課題とよく似ています。推論から始めます。最初の文字と残りを知る必要があります。

```typescript
type KebabCase<S> = S extends `${infer C}${infer T}` ? never : never;
```

文字と残りのパターンに当てはまらなければ、文字列の処理は終わり、もう何も残っていません。そこで、入力の文字列をそのまま返します。

```typescript
type KebabCase<S> = S extends `${infer C}${infer T}` ? never : S;
```

パターンに当てはまる場合は、2 つのケースを扱う必要があります。1 つ目は残りが大文字で始まらない場合、2 つ目は大文字で始まる場合です。これは `Uncapitalize` 型を使って確認できます。

```typescript
type KebabCase<S> = S extends `${infer C}${infer T}`
  ? T extends Uncapitalize<T>
    ? never
    : never
  : S;
```

残りが大文字で始まらない場合はどうするでしょうか？ たとえば「Foo」や「foo」の場合です。最初の文字を小文字にし、残りはそのままにします。ほかの文字を処理するために、型の適用を続ける必要があることを忘れないでください。

```typescript
type KebabCase<S> = S extends `${infer C}${infer T}`
  ? T extends Uncapitalize<T>
    ? `${Uncapitalize<C>}${KebabCase<T>}`
    : never
  : S;
```

最後は、「fooBar」のように残りが大文字で始まる場合です。最初の文字を小文字にし、ハイフンを加え、残りを再帰的に処理し続けます。ここで残りを小文字にする必要はありません。いずれ `Uncapitalize<C>` で小文字になるからです。

```typescript
type KebabCase<S> = S extends `${infer C}${infer T}`
  ? T extends Uncapitalize<T>
    ? `${Uncapitalize<C>}${KebabCase<T>}`
    : `${Uncapitalize<C>}-${KebabCase<T>}`
  : S;
```

## 参考

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)

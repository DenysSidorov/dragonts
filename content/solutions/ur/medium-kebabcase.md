---
id: 612
title: KebabCase
lang: ur
level: medium
tags: template-literal
origin: ghaiklor
---

## چیلنج

`camelCase` یا `PascalCase` سٹرنگ کو `kebab-case` سے بدلیں۔

`FooBarBaz` -> `foo-bar-baz`

مثال کے طور پر

```ts
type FooBarBaz = KebabCase<"FooBarBaz">
const foobarbaz: FooBarBaz = "foo-bar-baz"

type DoNothing = KebabCase<"do-nothing">
const doNothing: DoNothing = "do-nothing"
```

## حل

اس میں ["CamelCase"](./hard-camelcase.md) چیلنج سے بہت کچھ ملتا جلتا ہے۔ انفرنس سے شروع کرتے ہیں؛ ہمیں پہلا حرف اور دُم جاننی ہے۔

```typescript
type KebabCase<S> = S extends `${infer C}${infer T}` ? never : never;
```

جب حرف اور دُم کا پیٹرن نہ ملے تو سٹرنگ ختم ہو چکی ہے اور کچھ نہیں بچا۔ اس لیے ان پٹ سٹرنگ بغیر بدلے لوٹا دیتے ہیں۔

```typescript
type KebabCase<S> = S extends `${infer C}${infer T}` ? never : S;
```

لیکن پیٹرن ملے تو دو صورتیں سنبھالنی ہیں۔ ایک جب دُم بڑے حرف سے شروع نہ ہو، اور دوسری جب ہو۔ اسے جانچنے کے لیے `Uncapitalize` ٹائپ استعمال کر سکتے ہیں۔

```typescript
type KebabCase<S> = S extends `${infer C}${infer T}`
  ? T extends Uncapitalize<T>
    ? never
    : never
  : S;
```

اگر دُم بڑے حرف سے شروع نہ ہو تو کیا کریں؟ مطلب ہمارے پاس “Foo” یا “foo” جیسا کچھ ہے۔ اس لیے پہلے حرف کو چھوٹا کرتے ہیں اور دُم ویسی ہی چھوڑ دیتے ہیں۔ باقی حروف کے لیے ٹائپ لگاتے رہنا نہ بھولیں۔

```typescript
type KebabCase<S> = S extends `${infer C}${infer T}`
  ? T extends Uncapitalize<T>
    ? `${Uncapitalize<C>}${KebabCase<T>}`
    : never
  : S;
```

آخری صورت وہ ہے جب دُم بڑے حرف سے شروع ہو، جیسے “fooBar”۔ پہلے حرف کو چھوٹا کرنا ہے، ہائفن لگانا ہے اور دُم پر ریکرسو طور پر کام جاری رکھنا ہے۔ یہاں دُم کو چھوٹا کرنے کی ضرورت نہیں، کیونکہ وہ `Uncapitalize<C>` پر ویسے بھی چھوٹی ہو جائے گی۔

```typescript
type KebabCase<S> = S extends `${infer C}${infer T}`
  ? T extends Uncapitalize<T>
    ? `${Uncapitalize<C>}${KebabCase<T>}`
    : `${Uncapitalize<C>}-${KebabCase<T>}`
  : S;
```

## حوالہ جات

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)

---
id: 3188
title: Tuple to Nested Object
lang: ur
level: medium
tags: array
origin: ghaiklor
---

## چیلنج

ایک ٹپل ٹائپ `T` دیا گیا ہے جس میں صرف سٹرنگ ٹائپ ہیں، اور ایک ٹائپ `U`۔ ریکرسو طور پر ایک آبجیکٹ بنائیں۔

```typescript
type a = TupleToNestedObject<['a'], string> // {a: string}
type b = TupleToNestedObject<['a', 'b'], number> // {a: {b: number}}
type c = TupleToNestedObject<[], boolean> // boolean. if the tuple is empty, just return the U type
```

## حل

ٹپل کا مواد infer کرتے ہوئے اس پر چلنے سے شروع کرتے ہیں۔

```ts
type TupleToNestedObject<T, U> = T extends [infer F, ...infer R]
  ? never
  : never;
```

اگر `T` خالی ہو تو؟ تب ٹائپ `U` کو جوں کا توں لوٹاتے ہیں۔

```ts
type TupleToNestedObject<T, U> = T extends [infer F, ...infer R] ? never : U;
```

چونکہ `object` کی کلید صرف `string` ٹائپ کی ہو سکتی ہے، جانچنا ہے کہ `F` سٹرنگ ہے یا نہیں۔

```ts
type TupleToNestedObject<T, U> = T extends [infer F, ...infer R]
  ? F extends string
    ? never
    : never
  : U;
```

اگر `F` کا ٹائپ `string` ہو تو ایک `object` بنا کر بچے ہوئے ٹپل پر ریکرسو طور پر چلنا ہے۔ اس طرح پورے ٹپل پر چلتے ہوئے نیسٹڈ آبجیکٹ بناتے ہیں، جب تک ٹپل کا آخری اندراج نہ آ جائے، جہاں اس کے ٹائپ کے طور پر بس `U` لوٹا دیتے ہیں۔

```ts
type TupleToNestedObject<T, U> = T extends [infer F, ...infer R]
  ? F extends string
    ? { [P in F]: TupleToNestedObject<R, U> }
    : never
  : U;
```

## حوالہ جات

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)

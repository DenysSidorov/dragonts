---
id: 2688
title: StartsWith
lang: ur
level: medium
tags: template-literal
origin: ghaiklor
---

## چیلنج

`StartsWith<T, U>` بنائیں جو دو مخصوص سٹرنگ ٹائپ لے اور بتائے کہ کیا `T`، `U` سے شروع ہوتا ہے

مثال کے طور پر

```typescript
type a = StartsWith<'abc', 'ac'> // expected to be false
type b = StartsWith<'abc', 'ab'> // expected to be true
type c = StartsWith<'abc', 'abcd'> // expected to be false
```

## حل

TypeScript کے ٹیمپلیٹ لٹرل ٹائپ جاننے پر حل بالکل واضح ہو جاتا ہے۔ `any` ٹائپ والے ابتدائی ٹائپ سے شروع کرتے ہیں:

```typescript
type StartsWith<T, U> = any;
```

جانچنا ہے کہ ان پٹ ٹائپ پیرامیٹر `T`، سٹرنگ لٹرل `U` سے شروع ہوتا ہے یا نہیں۔ میں اسے مزید سادہ کر کے پہلے کنڈیشنل ٹائپ سے بس یہ جانچوں گا کہ `T`، `U` ہے یا نہیں:

```typescript
type StartsWith<T, U> = T extends `${U}` ? never : never;
```

اگر ان پٹ ٹائپ پیرامیٹر `T`، ٹائپ پیرامیٹر `U` جیسا ہی ہو تو کنڈیشنل ٹائپ کی درست والی شاخ میں جائیں گے۔ لیکن ان کا برابر ہونا ضروری نہیں۔ جانچنا ہے کہ وہ `U` سے شروع ہوتا ہے یا نہیں۔ یعنی لٹرل ٹائپ میں `U` کے بعد کچھ ہو تو ہمیں فرق نہیں پڑتا۔ اس لیے وہاں `any` ٹائپ رکھتے ہیں:

```typescript
type StartsWith<T, U> = T extends `${U}${any}` ? never : never;
```

اگر ٹائپ `T`، `U` سے شروع ہونے والی سٹرنگ کے پیٹرن سے میل کھائے تو `true` لٹرل ٹائپ لوٹاتے ہیں۔ ورنہ `false`:

```typescript
type StartsWith<T, U> = T extends `${U}${any}` ? true : false;
```

تمام ٹیسٹ پاس ہو گئے، لیکن کمپائل کی خرابی اب بھی ہے: “Type ‘U’ is not assignable to type ‘string | number | bigint | boolean | null | undefined’.“۔ وجہ یہ ہے کہ ہم نے جینرک پر پابندی لگا کر نہیں بتایا کہ `U` سٹرنگ ہے۔ اسے لگاتے ہیں:

```typescript
type StartsWith<T, U extends string> = T extends `${U}${any}` ? true : false;
```

## حوالہ جات

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Generic Constraints](https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-constraints)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/2/template-literal-types.html)

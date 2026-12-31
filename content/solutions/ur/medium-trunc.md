---
id: 5140
title: Trunc
lang: ur
level: medium
tags: template-literal
origin: ghaiklor
---

## چیلنج

`Math.trunc` کا ٹائپ ورژن بنائیں جو سٹرنگ یا عدد لے اور کسری ہندسے ہٹا کر عدد کا مکمل حصہ لوٹائے۔

مثال کے طور پر:

```typescript
type A = Trunc<12.34> // 12
```

## حل

اگر عدد خود سٹرنگ ہو تو نقطے سے پہلے کا حصہ لینا آسان ہے۔ تب بس سٹرنگ کو نقطے پر بانٹ کر پہلا حصہ لینا ہے۔

TypeScript کے ٹیمپلیٹ لٹرل ٹائپ کی بدولت یہ آسان ہے۔ پہلے اس ابتدائی ٹائپ سے شروع کریں گے جسے بنانا ہے:

```typescript
type Trunc<T> = any;
```

ہمارے پاس ایک ٹائپ پیرامیٹر ہے جو خود عدد لے گا۔ جیسا کہا، سٹرنگ بانٹنے پر پہلا حصہ آسانی سے مل جائے گا، اس لیے عدد کو سٹرنگ میں بدلنا ہے:

```typescript
type Trunc<T> = `${T}`;
```

خرابی ملتی ہے: “Type 'T' is not assignable to type 'string | number | bigint | boolean | null | undefined”۔ اسے ٹھیک کرنے کے لیے ٹائپ پیرامیٹر `T` پر جینرک پابندی لگائیں گے تاکہ ان پٹ صرف عدد اور سٹرنگ ہوں:

```typescript
type Trunc<T extends number | string> = `${T}`;
```

اب عدد سٹرنگ کی شکل میں ہے۔ آگے کنڈیشنل ٹائپ سے جانچ سکتے ہیں کہ سٹرنگ میں نقطہ ہے یا نہیں۔ اگر ہے تو اس کے حصے infer کریں گے:

```typescript
type Trunc<T extends number | string> = `${T}` extends `${infer R}.${infer _}`
  ? never
  : never;
```

اس جانچ سے ہم نقطہ ہونے اور نہ ہونے والی صورتوں میں فرق کر سکتے ہیں۔

نقطہ ہونے پر اس سے پہلے کا ٹکڑا ٹائپ پیرامیٹر `R` میں ملے گا، اور نقطے کے بعد کا حصہ چھوڑ کر اسے لوٹا سکتے ہیں:

```typescript
type Trunc<T extends number | string> = `${T}` extends `${infer R}.${infer _}`
  ? R
  : never;
```

لیکن سٹرنگ میں نقطہ نہ ہو تو کیا لوٹائیں؟ مطلب کاٹنے کو کچھ نہیں، اس لیے ان پٹ ٹائپ بغیر بدلے لوٹاتے ہیں:

```typescript
type Trunc<T extends number | string> = `${T}` extends `${infer R}.${infer _}`
  ? R
  : `${T}`;
```

اس طرح حل لکھتے وقت کے تمام ٹیسٹ پاس ہو جاتے ہیں!

## حوالہ جات

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Generic Constraints](https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-constraints)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/2/template-literal-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)

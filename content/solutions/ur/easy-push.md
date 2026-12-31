---
id: 3057
title: Push
lang: ur
level: easy
tags: array
origin: ghaiklor
---

## چیلنج

`Array.push` کا جینرک ورژن بنائیں

مثال کے طور پر:

```typescript
type Result = Push<[1, 2], '3'> // [1, 2, '3']
```

## حل

یہ واقعی آسان ہے۔ ایرے میں عنصر شامل کرنے والا ٹائپ بنانے کے لیے دو کام کرنے ہیں۔ پہلا، ایرے کے تمام عناصر لینا، اور دوسرا، ان میں ایک اور عنصر شامل کرنا۔

ایرے کے تمام عناصر لینے کے لیے ہم ویری ایڈک ٹپل ٹائپ استعمال کر سکتے ہیں۔ تو ان پٹ ٹائپ `T` کے انہی عناصر والا ایرے لوٹاتے ہیں:

```typescript
type Push<T, U> = [...T];
```

کمپائل کی خرابی ملتی ہے: “A rest element type must be an array type”۔ مطلب یہ کہ جو ٹائپ ایرے جیسا نہیں، اس پر ویری ایڈک ٹپل ٹائپ نہیں لگ سکتے۔ اس لیے جینرک پابندی لگا کر بتاتے ہیں کہ ہم صرف ایروں کے ساتھ کام کر رہے ہیں:

```typescript
type Push<T extends unknown[], U> = [...T];
```

اب ہمارے پاس ٹائپ پیرامیٹر `T` میں آئے ہوئے ایرے کی نقل ہے۔ بس `U` کا عنصر شامل کرنا باقی ہے:

```typescript
type Push<T extends unknown[], U> = [...T, U];
```

اس طرح ہم نے ٹائپ سسٹم میں push کا عمل بنا لیا۔

## حوالہ جات

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)

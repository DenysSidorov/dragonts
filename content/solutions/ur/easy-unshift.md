---
id: 3060
title: Unshift
lang: ur
level: easy
tags: array
origin: ghaiklor
---

## چیلنج

`Array.unshift` کا ٹائپ ورژن بنائیں

مثال کے طور پر:

```typescript
type Result = Unshift<[1, 2], 0> // [0, 1, 2]
```

## حل

اس میں [Push چیلنج](./easy-push.md) سے بہت کچھ ملتا جلتا ہے۔ وہاں ہم نے ایرے کے تمام عناصر لینے کے لیے ویری ایڈک ٹپل ٹائپ استعمال کیے تھے۔

یہاں بھی تقریباً یہی کرتے ہیں، بس ترتیب مختلف ہے۔ پہلے آئے ہوئے ایرے کے تمام عناصر لیتے ہیں:

```typescript
type Unshift<T, U> = [...T];
```

اس کوڈ سے ہمیں کمپائل کی خرابی “A rest element type must be an array type” ملتی ہے۔ ٹائپ پیرامیٹر پر پابندی لگا کر اسے ٹھیک کرتے ہیں:

```typescript
type Unshift<T extends unknown[], U> = [...T];
```

اب ہمارے پاس وہی ایرے ہے جو آیا تھا۔ بس ٹپل کے شروع میں ایک عنصر شامل کرنا ہے۔ وہی کرتے ہیں:

```typescript
type Unshift<T extends unknown[], U> = [U, ...T];
```

اس طرح ہم نے ٹائپ سسٹم میں “unshift” فنکشن بنا لیا!

## حوالہ جات

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Generic Constraints](https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-constraints)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)

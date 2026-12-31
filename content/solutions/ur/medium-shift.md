---
id: 3062
title: Shift
lang: ur
level: medium
tags: array
origin: ghaiklor
---

## چیلنج

`Array.shift` کا ٹائپ ورژن بنائیں

مثال کے طور پر

```typescript
type Result = Shift<[3, 2, 1]> // [2, 1]
```

## حل

ٹپل کے ساتھ کام کرنے والا ایک اور چیلنج۔ یہاں ٹپل کے شروع کا عنصر اور “دوسرا” حصہ، یعنی دُم، الگ کرنے ہیں۔ ابتدائی ٹائپ سے شروع کرتے ہیں:

```typescript
type Shift<T> = any;
```

ٹپل کا پہلا عنصر اور باقی لینے کے لیے کنڈیشنل ٹائپ میں انفرنس استعمال کر سکتے ہیں:

```typescript
type Shift<T> = T extends [infer _, ...infer T] ? never : never;
```

پہلے عنصر کا نام `_` ہے، کیونکہ ہمیں اس سے غرض نہیں۔ غرض باقی ٹپل سے ہے، جو بالکل وہی shift کیا ہوا ٹپل ہے۔ اس لیے اسے کنڈیشنل ٹائپ کی درست والی شاخ سے لوٹاتے ہیں:

```typescript
type Shift<T> = T extends [infer _, ...infer T] ? T : never;
```

جب ٹائپ پیرامیٹر `T` سر اور دُم کے پیٹرن سے میل نہ کھائے تو خالی ٹپل لوٹائیں، کیونکہ shift کرنے کو کچھ ہے ہی نہیں:

```typescript
type Shift<T> = T extends [infer _, ...infer T] ? T : [];
```

## حوالہ جات

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)

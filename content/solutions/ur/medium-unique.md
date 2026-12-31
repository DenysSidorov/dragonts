---
id: 5360
title: Unique
lang: ur
level: medium
tags: array
origin: ghaiklor
---

## چیلنج

Lodash.uniq کا ٹائپ ورژن بنائیں۔ Unique<T> ایرے T لیتا ہے اور دہرائی گئی قدروں کے بغیر ایرے T لوٹاتا ہے۔

```ts
type Res = Unique<[1, 1, 2, 2, 3, 3]>; // expected to be [1, 2, 3]
type Res1 = Unique<[1, 2, 3, 4, 4, 5, 6, 7]>; // expected to be [1, 2, 3, 4, 5, 6, 7]
type Res2 = Unique<[1, "a", 2, "b", 2, "a"]>; // expected to be [1, "a", 2, "b"]
type Res3 = Unique<[string, number, 1, "a", 1, string, 2, "b", 2, number]>; // expected to be [string, number, 1, "a", 2, "b"]
type Res4 = Unique<[unknown, unknown, any, any, never, never]>; // expected to be [unknown, any, never]
```

## حل

اس چیلنج میں lodash کا `.uniq()` فنکشن ٹائپ سسٹم میں بنانا ہے۔ ہمارا ٹائپ ایک ٹائپ پیرامیٹر لے گا، جو عناصر کا ٹپل ہے۔ اس میں سے دہرائے گئے عناصر چھان کر صرف منفرد چھوڑنے ہیں۔

میں ابتدائی ٹائپ سے شروع کروں گا:

```typescript
type Unique<T> = any;
```

یہ جانچنے کے لیے کہ عنصر ٹپل میں منفرد ہے یا نہیں، پہلے اسے لینا ہو گا۔ اس کے لیے کنڈیشنل ٹائپ میں انفرنس استعمال کریں گے۔

لیکن یہ الٹی ترتیب میں کریں گے۔ متوقع نتیجے میں منفرد عناصر کی ترتیب پر دھیان دیں۔ اگر اسے `[infer H, ...infer T]` کی طرح کریں تو حتمی نتیجہ غلط ترتیب میں ہو گا۔ اس لیے میں ٹپل کا آخری عنصر آئٹم کے طور پر لیتا ہوں اور باقی ٹپل سر میں جاتا ہے:

```typescript
type Unique<T> = T extends [...infer H, infer T] ? never : never;
```

اب عنصر ٹائپ پیرامیٹر `T` میں ہے، تو کیا جانچیں؟ یہ کہ عنصر `T` ٹپل کے دوسرے حصے، یعنی سر، میں ہے یا نہیں:

```typescript
type Unique<T> = T extends [...infer H, infer T]
  ? T extends H[number]
    ? never
    : never
  : never;
```

کنڈیشنل ٹائپ `T extends H[number]` سے جانچ سکتے ہیں کہ ٹائپ `T`، `H` کے عناصر کی یونین میں ہے یا نہیں۔ اگر ہے تو `T` دہرایا گیا ہے اور اسے چھوڑنا ہے۔ یعنی سر میں جو بچا ہے بس وہی لوٹاتے ہیں:

```typescript
type Unique<T> = T extends [...infer H, infer T]
  ? T extends H[number]
    ? [...Unique<H>]
    : never
  : never;
```

لیکن اگر وہ سر میں نہیں تو عنصر منفرد ہے! ایسی صورت میں `T` کو ٹپل میں شامل کرتے ہیں:

```typescript
type Unique<T> = T extends [...infer H, infer T]
  ? T extends H[number]
    ? [...Unique<H>]
    : [...Unique<H>, T]
  : never;
```

آخری صورت وہ ہے جب ان پٹ ٹائپ پیرامیٹر `T` ٹپل سے میل نہ کھائے۔ تب بس خالی ٹپل لوٹاتے ہیں تاکہ ریکرسو کال میں سپریڈ نہ ٹوٹے:

```typescript
type Unique<T> = T extends [...infer H, infer T]
  ? T extends H[number]
    ? [...Unique<H>]
    : [...Unique<H>, T]
  : [];
```

اس طرح ہم نے ایسا ٹائپ بنایا جو منفرد عناصر والا ٹپل لوٹاتا ہے۔

## حوالہ جات

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)

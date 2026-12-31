---
id: 5117
title: Without
lang: ur
level: medium
tags: union array
origin: ghaiklor
---

## چیلنج

Lodash.without کا ٹائپ ورژن بنائیں۔ Without<T, U> ایرے T اور عدد یا ایرے U لیتا ہے اور U کے عناصر کے بغیر ایرے لوٹاتا ہے۔

```ts
type Res = Without<[1, 2], 1>; // expected to be [2]
type Res1 = Without<[1, 2, 4, 1, 5], [1, 2]>; // expected to be [4, 5]
type Res2 = Without<[2, 3, 2, 3, 2, 3, 2, 3], [2, 3]>; // expected to be []
```

## حل

یہ چیلنج واقعی دلچسپ تھا۔ ہمیں ایسا ٹائپ بنانا ہے جو ٹپل سے آئٹم چھان سکے۔ ابتدائی ٹائپ سے شروع کرتے ہیں:

```typescript
type Without<T, U> = any;
```

ہمیں ٹپل کے خاص آئٹم کے ساتھ کام کرنا ہے، اس لیے میں انفرنس سے ایک آئٹم اور باقی ٹپل لیتا ہوں:

```typescript
type Without<T, U> = T extends [infer H, ...infer T] ? never : never;
```

ٹپل سے آئٹم ملنے پر جانچ سکتے ہیں کہ وہ ٹائپ `U` ہے یا نہیں۔ یہ جانچ اس لیے چاہیے تاکہ طے ہو کہ عنصر نتیجے میں شامل کرنا ہے یا نہیں:

```typescript
type Without<T, U> = T extends [infer H, ...infer T]
  ? H extends U
    ? never
    : never
  : never;
```

اگر وہ ان پٹ ٹائپ `U` کو “extend” کرتا ہے تو نتیجے میں اس کی ضرورت نہیں۔ اس لیے اسے چھوڑ کر اس کے بغیر ٹپل لوٹاتے ہیں۔ لیکن باقی آئٹم پر بھی کام کرنا ہے، اس لیے خالی ٹپل نہیں بلکہ `Without` کی ایک اور ریکرسو کال والا ٹپل لوٹاتے ہیں:

```typescript
type Without<T, U> = T extends [infer H, ...infer T]
  ? H extends U
    ? [...Without<T, U>]
    : never
  : never;
```

اس طرح ہم `T` میں سے وہ سب چھوڑ دیتے ہیں جو `U` میں بتایا گیا ہے۔ لیکن جب جانچ کہے کہ عنصر نہیں چھوڑنا تو خود عنصر والا ٹپل لوٹاتے ہیں:

```typescript
type Without<T, U> = T extends [infer H, ...infer T]
  ? H extends U
    ? [...Without<T, U>]
    : [H, ...Without<T, U>]
  : never;
```

ایک آخری `never` ٹائپ بچا ہے۔ چونکہ ہم ویری ایڈک ٹپل ٹائپ کے ساتھ کام کر رہے ہیں اور انہیں سپریڈ کر رہے ہیں، `never` کی جگہ خالی ٹپل لوٹانا ہے:

```typescript
type Without<T, U> = T extends [infer H, ...infer T]
  ? H extends U
    ? [...Without<T, U>]
    : [H, ...Without<T, U>]
  : [];
```

جب `U` پرمیٹو ٹائپ ہو تب حل کام کرتا ہے۔ لیکن چیلنج میں وہ اعداد کا ٹپل بھی ہو سکتا ہے۔ اس کے لیے `H extends U` میں ٹائپ `U` کو ایسا کنڈیشنل ٹائپ بنا سکتے ہیں جو یہ صورت جانچے۔

اگر `U` اعداد کا ٹپل ہو تو اس کے تمام آئٹم یونین کی شکل میں لوٹاتے ہیں، ورنہ بس `U`:

```typescript
type Without<T, U> = T extends [infer H, ...infer T]
  ? H extends (U extends number[] ? U[number] : U)
    ? [...Without<T, U>]
    : [H, ...Without<T, U>]
  : [];
```

مبارک ہو! ہم نے lodash کا `.without()` میتھڈ ٹائپ سسٹم میں بنا لیا۔

## حوالہ جات

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)

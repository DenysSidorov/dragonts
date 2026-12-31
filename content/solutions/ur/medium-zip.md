---
id: 4471
title: Zip
lang: ur
level: medium
tags: tuple
origin: ghaiklor
---

## چیلنج

اس چیلنج میں آپ کو ٹائپ `Zip<T, U>` بنانا ہے، T اور U کو `Tuple` ہونا چاہیے

```ts
type exp = Zip<[1, 2], [true, false]> // expected to be [[1, true], [2, false]]
```

## حل

پہلے وہ ابتدائی ٹائپ لکھتے ہیں جس سے چیلنج کا حل بنائیں گے۔ ٹائپ پیرامیٹر `T` میں پہلا ٹپل آتا ہے جسے zip کرنا ہے، اور `U` میں دوسرا:

```typescript
type Zip<T, U> = any;
```

کوڈ میں جانے سے پہلے ایک مثال سے بتاتا ہوں کہ یہاں zip کا کیا مطلب ہے۔ مثلاً آپ کے پاس ٹپل `[1, 2]` اور ٹپل `[true, false]` ہیں۔ ان کے پہلے عناصر کو ایک نئے ٹپل میں ملانا ہے: `[1, true]`۔ پھر دوسرے عناصر کے ساتھ یہی: `[2, false]`۔ آخر میں ان ٹپل کو ایک اور ٹپل میں رکھنا ہے: `[[1, true], [2, false]]`۔ zip کا یہی مطلب ہے۔

جیسا نظر آ رہا ہے، ٹپل کا پہلا عنصر لے پانا ضروری ہے۔ یہ انفرنس سے ہو سکتا ہے! پہلا ٹپل `T` لیں اور اس سے آئٹم (`TI`) اور دُم (`TT`) infer کریں:

```typescript
type Zip<T, U> = T extends [infer TI, ...infer TT] ? never : never;
```

لیکن ایک اور ٹپل ہے جس پر ہم نے دھیان نہیں دیا۔ دوسرا ٹپل `U` لے کر اس کے ساتھ بھی یہی کریں: آئٹم (`UI`) اور دُم (`UT`) infer کریں:

```typescript
type Zip<T, U> = T extends [infer TI, ...infer TT]
  ? U extends [infer UI, ...infer UT]
    ? never
    : never
  : never;
```

اگر دونوں ٹپل میں آئٹم اور دُم ہوں تو انہیں zip کر سکتے ہیں۔ اس کے لیے `TI` اور `UI` والا ٹپل لوٹاتے ہیں:

```typescript
type Zip<T, U> = T extends [infer TI, ...infer TT]
  ? U extends [infer UI, ...infer UT]
    ? [TI, UI]
    : never
  : never;
```

مسئلہ یہ ہے کہ باقی آئٹم پر کام نہیں ہوتا۔ بس ایک ٹپل ملتا ہے، اور کچھ نہیں۔ اس کے لیے `Zip` کو دوبارہ کال کر کے اسے دونوں دُمیں دے سکتے ہیں۔ یہ بھی نہ بھولیں کہ ٹپل کا ٹپل چاہیے، اس لیے اسے ایک بار اور مربع بریکٹ میں رکھتے ہیں:

```typescript
type Zip<T, U> = T extends [infer TI, ...infer TT]
  ? U extends [infer UI, ...infer UT]
    ? [[TI, UI], Zip<TT, UT>]
    : never
  : never;
```

دُم ختم ہونے تک ریکرسو طور پر zip کرنا زبردست ہے۔ لیکن `Zip` ٹائپ سے آخر میں ٹپل کا ٹپل ملتا ہے، جو ہمارے ٹپل کے ٹپل کے اندر چلا جاتا ہے، اور یہ ہمیں نہیں چاہیے۔ اسے کھولنا ہے، اس لیے `Zip` کال کرتے وقت ویری ایڈک ٹپل ٹائپ سے ٹپل کو کھول سکتے ہیں:

```typescript
type Zip<T, U> = T extends [infer TI, ...infer TT]
  ? U extends [infer UI, ...infer UT]
    ? [[TI, UI], ...Zip<TT, UT>]
    : never
  : never;
```

آخری سوال یہ ہے کہ جب دُم نہ بچے تو کیا کریں؟ `never` ٹائپ لوٹانے کے بجائے بس خالی ٹپل لوٹا سکتے ہیں۔ تب ہمارا سپریڈ ٹپل میں کچھ شامل نہیں کرے گا۔

```typescript
type Zip<T, U> = T extends [infer TI, ...infer TT]
  ? U extends [infer UI, ...infer UT]
    ? [[TI, UI], ...Zip<TT, UT>]
    : []
  : [];
```

## حوالہ جات

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)

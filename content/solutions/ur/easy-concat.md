---
id: 533
title: Concat
lang: ur
level: easy
tags: array
origin: ghaiklor
---

## چیلنج

JavaScript کا `Array.concat` فنکشن ٹائپ سسٹم میں بنائیں۔ ٹائپ دو آرگیومنٹ لیتا ہے۔ نتیجہ ایک نیا ایرے ہونا چاہیے جس میں ان پٹ بائیں سے دائیں ترتیب میں ہوں

مثال کے طور پر:

```ts
type Result = Concat<[1], [2]> // expected to be [1, 2]
```

## حل

TypeScript میں ایروں کے ساتھ کام کرتے ہوئے کچھ صورتوں میں ویری ایڈک ٹپل ٹائپ اکثر کام آتے ہیں۔ ان سے ہم جینرک سپریڈ بنا سکتے ہیں۔ میں سمجھانے کی کوشش کرتا ہوں، ساتھ رہیں۔

JavaScript میں دو ایرے جوڑنے کا کوڈ دیکھیں:

```js
function concat(arr1, arr2) {
  return [...arr1, ...arr2];
}
```

ہم سپریڈ آپریٹر سے `arr1` کا سب کچھ لے کر دوسرے ایرے میں رکھ سکتے ہیں۔ یہی `arr2` کے ساتھ بھی کر سکتے ہیں۔ اصل بات یہ ہے کہ یہ ایرے یا ٹپل کے عناصر پر چلتا ہے اور انہیں وہاں رکھ دیتا ہے جہاں سپریڈ آپریٹر استعمال ہوا ہو۔

ویری ایڈک ٹپل ٹائپ سے ہم یہی رویہ ٹائپ سسٹم میں دکھا سکتے ہیں۔ اگر دو جینرک ایرے جوڑنے ہوں تو ہم نیا ایرے لوٹا سکتے ہیں جس میں دونوں ایرے سپریڈ آپریٹر کے پیچھے ہوں:

```ts
type Concat<T, U> = [...T, ...U];
```

لیکن ہمیں “A rest element type must be an array type.” کی خرابی ملتی ہے۔ کمپائلر کو یہ بتا کر اسے ٹھیک کرتے ہیں کہ یہ ٹائپ ایرے ہیں:

```ts
type Concat<T extends unknown[], U extends unknown[]> = [...T, ...U];
```

## حوالہ جات

- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)

---
id: 27958
title: CheckRepeatedTuple
lang: ur
level: medium
tags: array
origin: ghaiklor
---

## چیلنج

ٹائپ `CheckRepeatedChars<T>` بنائیں جو بتائے کہ ٹائپ `T` میں کوئی رکن دہرایا گیا ہے یا نہیں

مثال کے طور پر:

```ts
type CheckRepeatedTuple<[1, 2, 3]>   // false
type CheckRepeatedTuple<[1, 2, 1]>   // true
```

## حل

اس چیلنج کا خیال یہ جانچنا ہے کہ ٹپل میں دہرائے گئے عناصر ہیں یا نہیں۔ ہمیں اس کا ایک ایک عنصر لے کر دیکھنا ہے کہ وہ دہرایا گیا ہے یا نہیں۔

اس کے لیے ہم پہلا عنصر infer کر کے جانچ سکتے ہیں کہ وہ ٹپل کے باقی حصے میں ہے یا نہیں۔ یعنی ہم پہلا عنصر `F` infer کریں گے اور دیکھیں گے کہ وہ یونین `Rest[number]` کو extend کرتا ہے یا نہیں۔

```ts
type CheckRepeatedTuple<T extends unknown[]> = T extends [
  infer F,
  ...infer Rest,
]
  ? F extends Rest[number]
    ? true
    : false
  : false;
```

اگر پہلا عنصر `F`، `Rest[number]` میں ہے تو وہ دہرایا گیا ہے، اس لیے `true` لوٹاتے ہیں۔ اگر نہیں ہے تو ٹپل کے باقی حصے `Rest` کے ساتھ `CheckRepeatedTuple` کو دوبارہ ریکرسو طور پر کال کرتے ہیں، تاکہ دیے گئے ٹپل کا پہلا عنصر infer کرنے کا عمل دہرایا جائے۔

```ts
type CheckRepeatedTuple<T extends unknown[]> = T extends [
  infer F,
  ...infer Rest,
]
  ? F extends Rest[number]
    ? true
    : CheckRepeatedTuple<Rest>
  : false;
```

## حوالہ جات

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)

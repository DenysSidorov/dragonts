---
id: 15
title: Last of Array
lang: ur
level: medium
tags: array
origin: ghaiklor
---

## چیلنج

> اس چیلنج میں TypeScript 4.0 استعمال کرنے کا مشورہ ہے

ایک جینرک `Last<T>` بنائیں جو ایرے `T` لے اور اس کا آخری عنصر لوٹائے۔

مثال کے طور پر

```ts
type arr1 = ['a', 'b', 'c']
type arr2 = [3, 2, 1]

type tail1 = Last<arr1> // expected to be 'c'
type tail2 = Last<arr2> // expected to be 1
```

## حل

ایرے کا آخری عنصر لینے کے لیے سر سے شروع کر کے آخری عنصر ملنے تک تمام عناصر لینے ہوتے ہیں۔ یہ [ویری ایڈک ٹپل ٹائپ](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types) استعمال کرنے کا اشارہ ہے؛ ہمارے پاس ایرے ہے اور اس کے عناصر کے ساتھ کام کرنا ہے۔

ویری ایڈک ٹپل ٹائپ جاننے پر حل کافی واضح ہے۔ سر میں کچھ بھی اور پھر آخری عنصر لینا ہے۔ [کنڈیشنل ٹائپ میں ٹائپ انفرنس](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types) کے ساتھ ملانے پر آخری عنصر infer کرنا آسان ہے:

```ts
type Last<T extends any[]> = T extends [...infer X, infer L] ? L : never;
```

## حوالہ جات

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)

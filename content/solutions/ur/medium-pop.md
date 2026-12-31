---
id: 16
title: Pop
lang: ur
level: medium
tags: array
origin: ghaiklor
---

## چیلنج

> اس چیلنج میں TypeScript 4.0 استعمال کرنے کا مشورہ ہے

ایک جینرک `Pop<T>` بنائیں جو ایرے `T` لے اور آخری عنصر کے بغیر ایرے لوٹائے۔

مثال کے طور پر

```ts
type arr1 = ['a', 'b', 'c', 'd']
type arr2 = [3, 2, 1]

type re1 = Pop<arr1> // expected to be ['a', 'b', 'c']
type re2 = Pop<arr2> // expected to be [3, 2]
```

**اضافی**: کیا آپ اسی طرح `Shift`، `Push` اور `Unshift` بھی بنا سکتے ہیں؟

## حل

ایرے کو دو حصوں میں بانٹنا ہے: سر سے آخری عنصر تک کا سب کچھ، اور خود آخری عنصر۔ پھر آخری عنصر ہٹا کر دوسرا حصہ لوٹا سکتے ہیں۔

اس کے لیے [ویری ایڈک ٹپل ٹائپ](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types) استعمال کر سکتے ہیں۔ انہیں [کنڈیشنل ٹائپ میں ٹائپ انفرنس](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types) کے ساتھ ملا کر ضروری حصے infer کر سکتے ہیں:

```ts
type Pop<T extends any[]> = T extends [...infer H, infer T] ? H : never;
```

اگر `T` کو ایسے ایرے کے ٹائپ کو تفویض کیا جا سکے جو دو حصوں میں بٹ سکے تو آخری کو چھوڑ کر سب کچھ لوٹاتے ہیں، ورنہ `never`۔

## حوالہ جات

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)

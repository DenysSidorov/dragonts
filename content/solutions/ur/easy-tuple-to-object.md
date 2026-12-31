---
id: 11
title: Tuple to Object
lang: ur
level: easy
tags: tuple
origin: ghaiklor
---

## چیلنج

ایک ایرے دیا گیا ہے، اسے آبجیکٹ ٹائپ میں بدلیں۔ کلید اور قدر دونوں دیے گئے ایرے میں سے ہونی چاہییں۔

مثال کے طور پر:

```ts
const tuple = ['tesla', 'model 3', 'model X', 'model Y'] as const

type result = TupleToObject<typeof tuple> // expected { 'tesla': 'tesla', 'model 3': 'model 3', 'model X': 'model X', 'model Y': 'model Y'}
```

## حل

ہمیں ایرے کی تمام قدریں لے کر انہیں نئے آبجیکٹ کی کلیدیں اور قدریں بنانا ہے۔

انڈیکسڈ ٹائپ سے یہ آسان ہے۔ `T[number]` سے ہم ایرے کی قدریں لے سکتے ہیں۔ میپڈ ٹائپ کی مدد سے ہم `T[number]` کی ان قدروں پر چل کر ایسا نیا ٹائپ لوٹا سکتے ہیں جس میں کلید اور قدر `T[number]` کا ٹائپ ہوں:

```ts
type TupleToObject<T extends readonly PropertyKey[]> = { [K in T[number]]: K };
```

## حوالہ جات

- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Indexed Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)

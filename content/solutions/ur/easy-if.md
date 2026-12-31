---
id: 268
title: If
lang: ur
level: easy
tags: utils
origin: ghaiklor
---

## چیلنج

یوٹیلیٹی ٹائپ `If<C, T, F>` بنائیں جو شرط `C`، درست ہونے پر قدر `T` اور غلط ہونے پر قدر `F` لے۔ `C` یا تو `true` ہو گا یا `false`، جبکہ `T` اور `F` کوئی بھی ٹائپ ہو سکتے ہیں۔

مثال کے طور پر:

```ts
type A = If<true, 'a', 'b'>  // expected to be 'a'
type B = If<false, 'a', 'b'> // expected to be 'b'
```

## حل

اگر آپ کو یقین نہیں کہ TypeScript میں [کنڈیشنل ٹائپ](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html) کب استعمال کریں، تو جواب ہے: جب ٹائپ پر “if” لگانا ہو۔ یہاں ہمیں بالکل یہی کرنا ہے۔

اگر شرط والا ٹائپ `true` ہو تو “true” شاخ لینی ہے، ورنہ “false” شاخ:

```ts
type If<C, T, F> = C extends true ? T : F;
```

اس طرح ہمیں کمپائل کی خرابی ملے گی، کیونکہ ہم `C` کو بولین ٹائپ کو تفویض کرنے کی کوشش کر رہے ہیں مگر ایسی کوئی پابندی نہیں لگائی۔ ٹائپ پیرامیٹر `C` میں `extends boolean` لگا کر اسے ٹھیک کرتے ہیں:

```ts
type If<C extends boolean, T, F> = C extends true ? T : F;
```

## حوالہ جات

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)

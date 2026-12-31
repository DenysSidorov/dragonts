---
id: 18
title: Length of Tuple
lang: ur
level: easy
tags: tuple
origin: ghaiklor
---

## چیلنج

ایک ٹپل دیا گیا ہے، آپ کو ایک جینرک `Length` بنانا ہے جو ٹپل کی لمبائی دے

مثال کے طور پر:

```ts
type tesla = ['tesla', 'model 3', 'model X', 'model Y']
type spaceX = ['FALCON 9', 'FALCON HEAVY', 'DRAGON', 'STARSHIP', 'HUMAN SPACEFLIGHT']

type teslaLength = Length<tesla>  // expected 4
type spaceXLength = Length<spaceX> // expected 5
```

## حل

ہم جانتے ہیں کہ JavaScript میں ایرے کی لمبائی `length` پراپرٹی سے ملتی ہے۔ ٹائپ میں بھی یہی کر سکتے ہیں:

```ts
type Length<T extends any> = T["length"];
```

لیکن اس طرح ہمیں کمپائل کی خرابی `Type 'length' cannot be used to index type 'T'.` ملے گی۔ ہم TypeScript کو اشارہ دے کر بتا سکتے ہیں کہ ہمارے ان پٹ ٹائپ پیرامیٹر میں `length` پراپرٹی ہے:

```ts
type Length<T extends { length: number }> = T["length"];
```

لیکن اس صورت میں T میں ایرے اور سٹرنگ دونوں آ جاتے ہیں۔ اس کے بجائے یوں جانچتے ہیں کہ T ایک ایرے ہے:

```ts
type Length<T extends readonly any[]> = T["length"];
```

## حوالہ جات

- [Indexed Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)

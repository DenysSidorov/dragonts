---
id: 14
title: First of Array
lang: ur
level: easy
tags: array
origin: ghaiklor
---

## چیلنج

ایک جینرک `First<T>` بنائیں جو ایرے `T` لے اور اس کے پہلے عنصر کا ٹائپ لوٹائے۔

مثال کے طور پر:

```ts
type arr1 = ['a', 'b', 'c']
type arr2 = [3, 2, 1]

type head1 = First<arr1> // expected to be 'a'
type head2 = First<arr2> // expected to be 3
```

## حل

سب سے پہلے ذہن میں یہی آتا ہے کہ لُک اَپ ٹائپ استعمال کر کے بس `T[0]` لکھ دیں:

```ts
type First<T extends any[]> = T[0];
```

لیکن ایک سرحدی صورت سنبھالنی ہے۔ اگر ہم خالی ایرے دیں تو `T[0]` کام نہیں کرے گا، کیونکہ کوئی عنصر ہی نہیں۔

اس لیے ایرے کے پہلے عنصر تک پہنچنے سے پہلے جانچنا ہو گا کہ ایرے خالی تو نہیں۔ اس کے لیے ہم TypeScript کے [کنڈیشنل ٹائپ](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html) استعمال کر سکتے ہیں۔

ان کا خیال کافی سیدھا ہے۔ اگر ٹائپ کو شرط والے ٹائپ کو تفویض کیا جا سکے تو وہ “true” شاخ میں جاتا ہے، ورنہ “false” کا راستہ لیتا ہے۔

ہم جانچیں گے کہ ایرے خالی ہے یا نہیں۔ خالی ہو تو کچھ نہیں لوٹائیں گے، ورنہ ایرے کا پہلا عنصر لوٹائیں گے:

```ts
type First<T extends any[]> = T extends [] ? never : T[0];
```

## حوالہ جات

- [Indexed Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)

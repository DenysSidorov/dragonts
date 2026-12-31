---
id: 10
title: Tuple to Union
lang: ur
level: medium
tags: infer tuple union
origin: ghaiklor
---

## چیلنج

ایک جینرک `TupleToUnion<T>` بنائیں جو ٹپل کی قدروں کو ان کی یونین میں بدلے۔

مثال کے طور پر

```ts
type Arr = ['1', '2', '3']

type Test = TupleToUnion<Arr> // expected to be '1' | '2' | '3'
```

## حل

ہمیں ایرے کے تمام عناصر لے کر انہیں یونین میں بدلنا ہے۔ اچھی بات ہے کہ TypeScript کے ٹائپ سسٹم میں یہ پہلے سے ہے: [لُک اَپ ٹائپ](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-2-1.html#keyof-and-lookup-types)۔

`T` کے تمام عناصر کی یونین لینے کے لیے `T[number]` استعمال کر سکتے ہیں:

```ts
type TupleToUnion<T> = T[number];
```

لیکن خرابی ملے گی: “Type ‘number’ cannot be used to index type ‘T’“۔ وجہ یہ ہے کہ `T` پر ایسی پابندی نہیں جو کمپائلر کو بتائے کہ یہ ایرے ہے اور اسے انڈیکس کیا جا سکتا ہے۔ `extends unknown[]` لگا کر اسے ٹھیک کرتے ہیں:

```ts
type TupleToUnion<T extends unknown[]> = T[number];
```

## حوالہ جات

- [Lookup Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-2-1.html#keyof-and-lookup-types)

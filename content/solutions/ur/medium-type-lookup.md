---
id: 62
title: Type Lookup
lang: ur
level: medium
tags: union map
origin: ghaiklor
---

## چیلنج

کبھی کبھی آپ یونین میں کسی ٹائپ کو اس کی خصوصیات سے ڈھونڈنا چاہتے ہیں۔

اس چیلنج میں ہم یونین `Cat | Dog` میں مشترک فیلڈ `type` سے تلاش کر کے متعلقہ ٹائپ حاصل کرنا چاہتے ہیں۔ یعنی نیچے کی مثال میں `LookUp<Dog | Cat, 'dog'>` سے `Dog` اور `LookUp<Dog | Cat, 'cat'>` سے `Cat` ملنا چاہیے۔

```ts
interface Cat {
  type: 'cat'
  breeds: 'Abyssinian' | 'Shorthair' | 'Curl' | 'Bengal'
}

interface Dog {
  type: 'dog'
  breeds: 'Hound' | 'Brittany' | 'Bulldog' | 'Boxer'
  color: 'brown' | 'white' | 'black'
}

type MyDogType = LookUp<Cat | Dog, 'dog'> // expected to be `Dog`
```

## حل

پہلے مجھے لگا کہ یہ ڈھیر ساری وضاحتوں والا بہت بڑا حل ہو گا، لیکن اس میں کچھ بھی غیر معمولی نہیں نکلا۔

ہم TypeScript کے [کنڈیشنل ٹائپ](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-2-8.html#conditional-types) جانتے ہیں، اور یہ بھی کہ ان سے جانچا جا سکتا ہے کہ ٹائپ کسی خاص ڈھانچے (اگر یوں کہہ سکوں) کو تفویض ہو سکتا ہے یا نہیں۔

تو جانچتے ہیں کہ `U` کو `{ type: T }` کو تفویض کیا جا سکتا ہے یا نہیں:

```ts
type LookUp<U, T> = U extends { type: T } ? U : never;
```

ویسے، قابلِ غور بات ہے کہ TypeScript میں کنڈیشنل ٹائپ [تقسیمی](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-2-8.html#distributive-conditional-types) ہوتے ہیں۔ اس لیے یونین کا ہر آئٹم ہماری شرط پر جانچا جائے گا۔

## حوالہ جات

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Distributive Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#distributive-conditional-types)

---
id: 4
title: Pick
lang: ur
level: easy
tags: union built-in
origin: ghaiklor
---

## چیلنج

بلٹ اِن جینرک `Pick<T, K>` کو استعمال کیے بغیر اسے بنائیں۔

`T` سے پراپرٹیوں کا مجموعہ `K` چن کر ایک ٹائپ بناتا ہے

مثال کے طور پر:

```ts
interface Todo {
  title: string
  description: string
  completed: boolean
}

type TodoPreview = MyPick<Todo, 'title' | 'completed'>

const todo: TodoPreview = {
    title: 'Clean room',
    completed: false,
}
```

## حل

اس چیلنج کو حل کرنے کے لیے ہمیں لُک اَپ ٹائپ (Lookup Types) اور میپڈ ٹائپ (Mapped Types) چاہییں۔

لُک اَپ ٹائپ سے ہم ایک ٹائپ میں سے نام کے ذریعے دوسرا ٹائپ نکال سکتے ہیں۔ یہ کلید سے آبجیکٹ کی قدر لینے جیسا ہے۔

میپڈ ٹائپ سے ہم کسی ٹائپ کی ہر پراپرٹی کو نئے ٹائپ میں بدل سکتے ہیں۔

ان کے بارے میں مزید پڑھنے اور یہ سمجھنے کے لیے کہ یہ کیا کرتے ہیں، TypeScript کی ویب سائٹ دیکھیں: [لُک اَپ ٹائپ](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-2-1.html#keyof-and-lookup-types) اور [میپڈ ٹائپ](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)۔

اب ہم جانتے ہیں کہ TypeScript میں لُک اَپ ٹائپ اور میپڈ ٹائپ ہیں۔ تو مطلوبہ ٹائپ کیسے بنائیں؟

ہمیں یونین `K` سے سب کچھ لینا ہے، اس پر چلنا ہے، اور ایسا نیا ٹائپ لوٹانا ہے جس میں صرف وہی کلیدیں ہوں۔ میپڈ ٹائپ بالکل یہی کرتے ہیں۔

قدروں کے ٹائپ جوں کے توں رہیں گے۔ لیکن انہیں اصل ٹائپ سے لینا ہے، اور یہیں لُک اَپ ٹائپ کام آتا ہے:

```ts
type MyPick<T, K extends keyof T> = { [P in K]: T[P] };
```

ہم کہہ رہے ہیں، “`K` سے سب کچھ لو، اسے `P` کا نام دو اور اسے ہمارے نئے آبجیکٹ کی نئی کلید بناؤ، جس کی قدر کا ٹائپ ان پٹ ٹائپ سے لیا جائے۔” شروع میں اسے سمجھنا مشکل ہے، اس لیے اگر کچھ سمجھ نہ آئے تو معلومات دوبارہ پڑھیں اور قدم بہ قدم ذہن میں بٹھائیں۔

## حوالہ جات

- [Lookup Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-2-1.html#keyof-and-lookup-types)
- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Indexed Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)

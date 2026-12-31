---
id: 3
title: Omit
lang: ur
level: medium
tags: union built-in
origin: ghaiklor
---

## چیلنج

بلٹ اِن جینرک `Omit<T, K>` کو استعمال کیے بغیر اسے بنائیں۔

`T` کی تمام پراپرٹیاں لے کر اور پھر `K` ہٹا کر ایک ٹائپ بناتا ہے

مثال کے طور پر

```ts
interface Todo {
  title: string
  description: string
  completed: boolean
}

type TodoPreview = MyOmit<Todo, 'description' | 'title'>

const todo: TodoPreview = {
  completed: false,
}
```

## حل

یہاں نیا آبجیکٹ ٹائپ لوٹانا ہے، لیکن بتائی گئی کلیدوں کے بغیر۔ صاف اشارہ ہے کہ [میپڈ ٹائپ](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html) استعمال کرنے ہیں۔ آبجیکٹ کی ہر پراپرٹی کو میپ کر کے نیا ٹائپ بنانا ہے۔

بنیادی اینٹ سے شروع کرتے ہیں اور وہی آبجیکٹ بناتے ہیں:

```ts
type MyOmit<T, K> = { [P in keyof T]: T[P] };
```

یہاں ہم `T` کی تمام کلیدوں پر چلتے ہیں، انہیں ٹائپ `P` میں رکھتے ہیں اور نئے آبجیکٹ ٹائپ کی کلید بناتے ہیں، جبکہ قدر کا ٹائپ `T[P]` کا ٹائپ ہے۔

اس طرح ہم تمام کلیدوں پر چلتے ہیں، لیکن جن سے ہمیں غرض نہیں انہیں نکالنا ہے۔ اس کے لیے ہم [“as” سنٹیکس سے کلید کا ٹائپ ری میپ](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#key-remapping-in-mapped-types) کر سکتے ہیں:

```ts
type MyOmit<T, K> = { [P in keyof T as P extends K ? never : P]: T[P] };
```

ہم `T` کی تمام پراپرٹیاں میپ کرتے ہیں، اور اگر پراپرٹی یونین `K` میں ہو تو اس کی کلید کے طور پر “never” ٹائپ لوٹاتے ہیں، ورنہ خود کلید۔ اس طرح پراپرٹیاں چھان کر مطلوبہ آبجیکٹ ٹائپ مل جاتا ہے۔

## حوالہ جات

- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Index Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Key remapping in mapped types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#key-remapping-in-mapped-types)

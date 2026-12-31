---
id: 28333
title: PublicType
lang: ur
level: medium
tags: template-literal mapped-type
origin: ghaiklor
---

## چیلنج

دیے گئے ٹائپ `T` سے وہ کلیدیں ہٹائیں جو `_` سے شروع ہوتی ہیں۔

## حل

یہاں نیا آبجیکٹ ٹائپ لوٹانا ہے، لیکن `_key` جیسی کلیدوں کے بغیر۔ یہ اشارہ ہے کہ [میپڈ ٹائپ](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html) استعمال کرنے ہیں۔ آبجیکٹ کی ہر پراپرٹی کو میپ کر کے جانچنا ہے کہ وہ `_key` جیسی ہے یا نہیں۔ اگر ہے تو اسے ہٹا دیں۔

بنیادی اینٹ سے شروع کرتے ہیں اور وہی آبجیکٹ بناتے ہیں:

```ts
type PublicType<T extends object> = { [P in keyof T]: T[P] };
```

یہاں ہم `T` کی تمام کلیدوں پر چلتے ہیں، انہیں ٹائپ `P` میں رکھتے ہیں اور نئے آبجیکٹ ٹائپ کی کلید بناتے ہیں، جبکہ قدر کا ٹائپ `T[P]` کا ٹائپ ہے۔

اس طرح ہم تمام کلیدوں پر چلتے ہیں، لیکن جن سے ہمیں غرض نہیں انہیں نکالنا ہے۔ اس کے لیے ہم [“as” سنٹیکس سے کلید کا ٹائپ ری میپ](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#key-remapping-in-mapped-types) کر سکتے ہیں اور [ٹیمپلیٹ لٹرل سنٹیکس سے](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types) جانچ سکتے ہیں کہ کلید `_` سے شروع ہوتی ہے یا نہیں:

```ts
type PublicType<T extends object> = {
  [P in keyof T as P extends `_${any}` ? never : P]: T[P];
};
```

ہم `T` کی تمام پراپرٹیاں میپ کرتے ہیں، اور اگر پراپرٹی `_ + K` ہو تو اس کی کلید کے طور پر `never` ٹائپ لوٹاتے ہیں، ورنہ خود کلید۔ اس طرح پراپرٹیاں چھان کر مطلوبہ آبجیکٹ ٹائپ مل جاتا ہے۔

## حوالہ جات

- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Index Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Key remapping in mapped types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#key-remapping-in-mapped-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)

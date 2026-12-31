---
id: 43
title: Exclude
lang: ur
level: easy
tags: built-in
origin: ghaiklor
---

## چیلنج

بلٹ اِن `Exclude<T, U>` بنائیں

> `T` سے وہ ٹائپ نکال دیں جو `U` کو تفویض کیے جا سکتے ہیں

مثال کے طور پر:

```ts
type Result = MyExclude<'a' | 'b' | 'c', 'a'> // 'b' | 'c'
```

## حل

یہاں ضروری بات یہ جاننا ہے کہ TypeScript میں کنڈیشنل ٹائپ [تقسیمی (distributive)](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#distributive-conditional-types) ہوتے ہیں۔

یعنی جب آپ `T extends U` لکھتے ہیں اور `T` ایک یونین ہو، تو درحقیقت TypeScript یونین `T` پر چلتا ہے اور شرط ہر عنصر پر لگاتا ہے۔

اس لیے حل کافی سیدھا ہے۔ ہم جانچتے ہیں کہ `T` کو `U` کو تفویض کیا جا سکتا ہے یا نہیں، اور اگر ہاں تو اسے چھوڑ دیتے ہیں:

```ts
type MyExclude<T, U> = T extends U ? never : T;
```

## حوالہ جات

- [Distributive Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#distributive-conditional-types)

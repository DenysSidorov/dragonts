---
id: 2595
title: PickByType
lang: ur
level: medium
tags: object
origin: ghaiklor
---

## چیلنج

`T` سے وہ پراپرٹیاں چنیں جن کا ٹائپ `U` کو تفویض کیا جا سکتا ہے۔

مثال کے طور پر

```typescript
type OnlyBoolean = PickByType<{
  name: string
  count: number
  isReadonly: boolean
  isEnable: boolean
}, boolean> // { isReadonly: boolean; isEnable: boolean; }
```

## حل

اس چیلنج میں آبجیکٹ پر چل کر صرف وہ فیلڈ رکھنے ہیں جنہیں `U` کو تفویض کیا جا سکے۔ ظاہر ہے میپڈ ٹائپ سے شروع کرنا ہے۔

تو ایسا آبجیکٹ بنانے سے شروع کرتے ہیں جو `T` کی تمام کلیدوں کی نقل بنائے:

```typescript
type PickByType<T, U> = { [P in keyof T]: T[P] };
```

پہلے `T` کی تمام کلیدیں لیں اور ان پر چلے۔ ہر بار TypeScript کلید کو ٹائپ `P` میں رکھے گا۔ کلید ہونے پر لُک اَپ ٹائپ `T[P]` سے قدر کا ٹائپ ملتا ہے۔

اب چلتے وقت فلٹر لگانے سے صرف وہی ملیں گے جنہیں `U` کو تفویض کیا جا سکے۔ یہاں “فلٹر” سے میری مراد کلیدوں کی ری میپنگ ہے۔ ری میپنگ لگا کر جانچ سکتے ہیں کہ کلید وہی ہے جو چاہیے:

```typescript
type PickByType<T, U> = {
  [P in keyof T as T[P] extends U ? never : never]: T[P];
};
```

`as` کے لفظ پر دھیان دیں، یہ کلید کی ری میپنگ کے آغاز کی نشانی ہے۔ اس کے بعد قدر کا ٹائپ جانچنے کے لیے کنڈیشنل ٹائپ لکھ سکتے ہیں۔ اگر قدر کے ٹائپ کو ٹائپ `U` کو تفویض کیا جا سکے تو کلید بغیر بدلے لوٹائیں گے۔ لیکن اگر `U` کو تفویض نہ ہو سکے تو `never` رہنے دیتے ہیں:

```typescript
type PickByType<T, U> = { [P in keyof T as T[P] extends U ? P : never]: T[P] };
```

اس طرح ہم نے ایسا ٹائپ بنایا جو قدر کے ٹائپ کی بنیاد پر کلیدیں چھانتا ہے۔

## حوالہ جات

- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Key remapping via as](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html#key-remapping-via-as)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [keyof and Lookup Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-2-1.html#keyof-and-lookup-types)

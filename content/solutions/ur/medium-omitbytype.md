---
id: 2852
title: OmitByType
lang: ur
level: medium
tags: object
origin: ghaiklor
---

## چیلنج

`T` سے وہ پراپرٹیاں چنیں جن کا ٹائپ `U` کو تفویض نہیں کیا جا سکتا۔

مثال کے طور پر

```typescript
type OmitBoolean = OmitByType<{
  name: string
  count: number
  isReadonly: boolean
  isEnable: boolean
}, boolean> // { name: string; count: number }
```

## حل

اس چیلنج کی مثال ہی اشارہ دیتی ہے کہ میپڈ ٹائپ کے ساتھ کام کرنا ہے۔ ایک آبجیکٹ ٹائپ سے دوسرا بنانا ہے جو پہلے کا ذیلی سیٹ ہو۔

جس ٹائپ کو بنانا ہے، اس کی خالی شکل سے شروع کریں گے:

```typescript
type OmitByType<T, U> = any;
```

مقصد ذیلی سیٹ بنانا ہے، اس لیے پورے آبجیکٹ کی نقل سے شروع کرتے ہیں۔ یہ میپڈ ٹائپ والا کلاسیکی طریقہ ہے:

```typescript
type OmitByType<T, U> = { [P in keyof T]: T[P] };
```

یہاں ٹائپ پیرامیٹر `T` کی تمام پراپرٹیوں پر چل کر انہیں نئے آبجیکٹ ٹائپ میں ڈالا جا رہا ہے۔ اس طرح ہمیں نقل ملتی ہے۔

اب کچھ پراپرٹیوں کو کسی طرح چھاننا ہے۔ اس کے لیے ری میپنگ استعمال کر سکتے ہیں۔ جانچنا ہے کہ قدر کا ٹائپ بتائے گئے ٹائپ سے میل کھاتا ہے یا نہیں:

```typescript
type OmitByType<T, U> = {
  [P in keyof T as T[P] extends U ? never : never]: T[P];
};
```

اگر قدر کا ٹائپ، ٹائپ پیرامیٹر `U` سے میل کھائے تو `never` ٹائپ لوٹانا ہے۔ تب وہ پراپرٹی نئے آبجیکٹ میں نہیں آئے گی۔ لیکن اگر ٹائپ میل نہ کھائیں تو پراپرٹی جوں کی توں لوٹانی ہے:

```typescript
type OmitByType<T, U> = { [P in keyof T as T[P] extends U ? never : P]: T[P] };
```

## حوالہ جات

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Key Remapping via as](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html#key-remapping-via-as)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)

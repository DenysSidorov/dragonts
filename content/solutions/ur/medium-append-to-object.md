---
id: 527
title: Append to Object
lang: ur
level: medium
tags: object-keys
origin: ghaiklor
---

## چیلنج

ایک ٹائپ بنائیں جو انٹرفیس میں نیا فیلڈ شامل کرے۔ ٹائپ تین آرگیومنٹ لیتا ہے۔ نتیجہ نئے فیلڈ والا آبجیکٹ ہونا چاہیے۔

مثال کے طور پر

```ts
type Test = { id: '1' }
type Result = AppendToObject<Test, 'value', 4> // expected to be { id: '1', value: 4 }
```

## حل

TypeScript میں آبجیکٹ یا انٹرفیس بدلنے کے لیے عموماً انٹرسیکشن ٹائپ کام آتے ہیں۔ یہ چیلنج بھی کوئی استثنا نہیں۔ میں نے ایسا ٹائپ لکھنے کی کوشش کی جو پورا `T` اور نئی پراپرٹی والا ایک آبجیکٹ لے:

```typescript
type AppendToObject<T, U, V> = T & { [P in U]: V };
```

بدقسمتی سے یہ حل ٹیسٹ پاس نہیں کرتا۔ انہیں انٹرسیکشن نہیں، ہموار ٹائپ چاہیے۔ اس لیے ایسا آبجیکٹ ٹائپ لوٹانا ہے جس میں تمام پراپرٹیاں اور ہماری نئی پراپرٹی ہو۔ میں `T` کی پراپرٹیوں کو میپ کرنے سے شروع کروں گا:

```typescript
type AppendToObject<T, U, V> = { [P in keyof T]: T[P] };
```

اب `T` کی پراپرٹیوں میں اپنی نئی پراپرٹی `U` شامل کرنی ہے۔ ترکیب آسان ہے: `in` آپریٹر کو یونین دینے سے آپ کو کوئی نہیں روکتا:

```typescript
type AppendToObject<T, U, V> = { [P in keyof T | U]: T[P] };
```

اس طرح ہمیں `T` کی تمام پراپرٹیاں اور `U` کی پراپرٹی ملے گی، بالکل جو چاہیے۔ اب `U` پر پابندی لگا کر چھوٹی موٹی خرابیاں ٹھیک کرتے ہیں:

```typescript
type AppendToObject<T, U extends string, V> = { [P in keyof T | U]: T[P] };
```

اب TypeScript صرف یہ بات نہیں سنبھال پاتا کہ `P` شاید `T` میں نہ ہو، کیونکہ `P`، `T` اور `U` کی یونین ہے۔ ہمیں یہ صورت سنبھالنی ہے: اگر `P`، `T` سے ہے تو `T[P]` لیں، ورنہ `V` دیں:

```typescript
type AppendToObject<T, U extends string, V> = {
  [P in keyof T | U]: P extends keyof T ? T[P] : V;
};
```

## حوالہ جات

- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Union Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#union-types)

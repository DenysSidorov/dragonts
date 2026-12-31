---
id: 3312
title: Parameters
lang: ur
level: easy
tags: infer tuple built-in
origin: ghaiklor
---

## چیلنج

بلٹ اِن جینرک Parameters<T> کو استعمال کیے بغیر اسے بنائیں۔

مثال کے طور پر:

```ts
const foo = (arg1: string, arg2: number): void => {}

type FunctionParamsType = MyParameters<typeof foo> // [arg1: string, arg2: number]
```

## حل

اس چیلنج میں ہمیں فنکشن کی معلومات کا ایک حصہ لینا ہے، زیادہ درست کہیں تو فنکشن کے پیرامیٹر۔ ایسے ٹائپ سے شروع کرتے ہیں جو جینرک ٹائپ `T` لے، جس سے ہم پیرامیٹر نکالیں گے:

```typescript
type MyParameters<T> = any;
```

اب “وہ ٹائپ حاصل کرنے کا جسے ہم ابھی نہیں جانتے” درست طریقہ کیا ہے؟ انفرنس! لیکن اس سے پہلے فنکشن سے ملانے والے ایک سادہ کنڈیشنل ٹائپ سے شروع کرتے ہیں:

```typescript
type MyParameters<T> = T extends (...args: any[]) => any ? never : never;
```

یہاں ہم جانچتے ہیں کہ ٹائپ `T` کسی بھی آرگیومنٹ اور کسی بھی ریٹرن ٹائپ والے فنکشن سے میل کھاتا ہے یا نہیں۔ اب پیرامیٹروں کی فہرست میں `any[]` کی جگہ انفرنس لگا سکتے ہیں:

```typescript
type MyParameters<T> = T extends (...args: infer P) => any ? never : never;
```

اس طرح TypeScript کمپائلر فنکشن کے پیرامیٹروں کی فہرست infer کر کے ٹائپ `P` میں رکھ دے گا۔ اب بس شاخ سے وہی ٹائپ لوٹانا ہے:

```typescript
type MyParameters<T> = T extends (...args: infer P) => any ? P : never;
```

## حوالہ جات

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)

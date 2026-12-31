---
id: 1097
title: IsUnion
lang: ur
level: medium
tags: union
origin: ghaiklor
---

## چیلنج

ٹائپ `IsUnion` بنائیں جو ان پٹ ٹائپ `T` لے اور بتائے کہ `T` یونین ٹائپ پر پہنچتا ہے یا نہیں۔

مثال کے طور پر:

```ts
type case1 = IsUnion<string> // false
type case2 = IsUnion<string | number> // true
type case3 = IsUnion<[string | number]> // false
```

## حل

ایسے چیلنج دیکھ کر مجھے ہمیشہ جھنجھلاہٹ ہوتی ہے۔ کیونکہ ایسا ٹائپ بنانے کا کوئی عمومی حل نہیں۔ کوئی بلٹ اِن یا اندرونی ٹائپ بھی نہیں جسے ہم استعمال کر سکیں۔

اس لیے تخلیقی ہو کر جو موجود ہے اسی سے کام چلانا ہے۔ پہلے سوچتے ہیں کہ یونین کیا ہیں اور کیا ظاہر کرتی ہیں۔

جب آپ سادہ ٹائپ دیتے ہیں، جیسے `string`، تو وہ `string` کے سوا کچھ نہیں ہو گا۔ لیکن جب آپ یونین دیتے ہیں، جیسے `string | number`، تو آپ کو `string` اور `number` کی ممکنہ قدروں کا سیٹ ملتا ہے۔

سادہ ٹائپ امکانات کا سیٹ ظاہر نہیں کرتے، جبکہ یونین کرتی ہیں۔ سادہ ٹائپ پر تقسیمی طور پر چلنے کا کوئی مطلب نہیں، لیکن یونین پر ہے۔

اور یہی وہ بنیادی فرق ہے جس سے پتا چل سکتا ہے کہ ٹائپ یونین ہے یا نہیں۔ اگر `T` یونین نہ ہو تو اس پر تقسیمی طور پر چلنے سے کچھ نہیں بدلتا۔ لیکن یونین ہو تو بہت کچھ بدل جاتا ہے۔

TypeScript میں ایک شاندار سہولت ہے: تقسیمی کنڈیشنل ٹائپ۔ جب آپ `T extends string ? true : false` لکھتے ہیں اور `T` یونین ہو، تو شرط تقسیم کر کے لگائی جاتی ہے۔ موٹے طور پر یہ یونین کے ہر عنصر کے لیے الگ کنڈیشنل ٹائپ جیسا ہے۔

```typescript
type IsString<T> = T extends string ? true : false;

// For example, we provide type T = string | number
// It is the same as this
type IsStringDistributive = string extends string
  ? true
  : false | number extends string
  ? true
  : false;
```

سمجھ رہے ہیں میں کس طرف جا رہا ہوں؟ اگر ٹائپ `T` یونین ہے تو تقسیمی کنڈیشنل ٹائپ سے ہم یونین کو بانٹ کر ان پٹ ٹائپ `T` سے اس کا موازنہ کر سکتے ہیں۔ اگر دونوں ایک جیسے ہوں تو یہ یونین نہیں۔ لیکن یونین ہو تو وہ ایک جیسے نہیں ہوں گے، کیونکہ `string`، `string | number` کو extend نہیں کرتا اور `number` بھی `string | number` کو extend نہیں کرتا۔

چلیں بنانا شروع کرتے ہیں! پہلے ان پٹ ٹائپ `T` کی نقل بنائیں گے تاکہ ان پٹ ٹائپ `T` بغیر بدلے موجود رہے۔ بعد میں دونوں کا موازنہ کریں گے۔

```typescript
type IsUnion<T, C = T> = never;
```

کنڈیشنل ٹائپ لگانے سے ہمیں تقسیمی رویہ ملتا ہے۔ کنڈیشنل ٹائپ کی “true” شاخ کے اندر ہمیں یونین کا ہر آئٹم ملے گا۔

```typescript
type IsUnion<T, C = T> = T extends C ? never : never;
```

اب سب سے اہم حصہ: آئٹم کا موازنہ اصل ان پٹ ٹائپ `T` سے کرنا۔ اگر دونوں ٹائپ ایک جیسے ہیں تو تقسیم ہوئی ہی نہیں، یعنی یہ یونین نہیں، اس لیے `false`۔ ورنہ تقسیم ہوئی اور ہم یونین کے ایک آئٹم کا موازنہ پوری یونین سے کر رہے ہیں، یعنی یہ یونین ہے، اس لیے `true`۔

```typescript
type IsUnion<T, C = T> = T extends C ? ([C] extends [T] ? false : true) : never;
```

ہو گیا! بات واضح کرنے کے لیے دکھاتا ہوں کہ تقسیمی کنڈیشنل ٹائپ کی “true” شاخ میں `[C]` اور `[T]` میں کیا ہوتا ہے۔

جب ہم یونین نہیں دیتے، جیسے `string`، تو دونوں میں ایک ہی ٹائپ ہوتا ہے۔ مطلب یہ یونین نہیں؛ ہم `false` لوٹاتے ہیں۔

```typescript
[T] = [string][C] = [string];
```

لیکن اگر ہم یونین دیں، جیسے `string | number`، تو دونوں میں مختلف ٹائپ ہوتے ہیں۔ ہماری نقل `C` میں ایسا ٹپل ہے جس کے اندر یونین ہے، جبکہ `T` میں تقسیمی کنڈیشنل ٹائپ کی بدولت ٹپل کی یونین ہے، اس لیے یہ یونین ہے۔

```typescript
[T] = [string] | [number]
[C] = [string | number]
```

## حوالہ جات

- [Union Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#union-types)
- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Distributive Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#distributive-conditional-types)
- [Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-1-3.html#tuple-types)

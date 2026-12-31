---
id: 529
title: Absolute
lang: ur
level: medium
tags: math template-literal
origin: ghaiklor
---

## چیلنج

ٹائپ `Absolute` بنائیں جو string، number یا bigint لے۔ نتیجہ مثبت عدد کی سٹرنگ ہونا چاہیے

مثال کے طور پر

```ts
type Test = -100
type Result = Absolute<Test> // expected to be "100"
```

## حل

عدد کی مطلق قدر حاصل کرنے کا سب سے آسان طریقہ اسے سٹرنگ میں بدل کر “-” کا نشان ہٹا دینا ہے۔ مذاق نہیں کر رہا، واقعی، بس “-” کا نشان ہٹا دیں۔

اس کے لیے ہم جانچ سکتے ہیں کہ ٹائپ کے ٹیمپلیٹ لٹرل میں “-” کا نشان ہے یا نہیں۔ اگر ہے تو “-” کے بغیر والا حصہ infer کرتے ہیں، ورنہ خود ٹائپ لوٹا دیتے ہیں:

```typescript
type Absolute<T extends number | string | bigint> = T extends `-${infer N}`
  ? N
  : T;
```

مثلاً اگر ہم ٹائپ `T = “-50”` دیں تو وہ `“-<N>”` سے میل کھائے گا، جہاں `N` صرف “50” ہو گا۔ یہ ایسے ہی کام کرتا ہے۔

ہم دیکھتے ہیں کہ کچھ ٹیسٹ اب بھی ناکام ہیں۔ وجہ یہ ہے کہ ہم ہر بار سٹرنگ نہیں لوٹاتے۔ مثبت عدد دینے پر وہ لٹرل ٹائپ سے میل نہیں کھاتا اور عدد ہی لوٹ آتا ہے، جبکہ ہمیں سٹرنگ لوٹانی ہے۔

اپنے `T` کو ٹیمپلیٹ لٹرل ٹائپ میں لپیٹ کر اسے ٹھیک کرتے ہیں:

```typescript
type Absolute<T extends number | string | bigint> = T extends `-${infer N}`
  ? N
  : `${T}`;
```

پھر بھی کچھ ٹیسٹ ناکام ہیں۔ ہم وہ صورت نہیں سنبھالتے جہاں `T` منفی عدد ہو۔ عدد شرط کے ٹیمپلیٹ لٹرل ٹائپ سے میل نہیں کھائے گا، اس لیے منفی عدد سٹرنگ کی شکل میں لوٹ آتا ہے۔ اس سے بچنے کے لیے ہم عدد کو سٹرنگ میں بدل سکتے ہیں:

```typescript
type Absolute<T extends number | string | bigint> = `${T}` extends `-${infer N}`
  ? N
  : `${T}`;
```

نتیجے میں ہمیں ایسا ٹائپ ملا جو کوئی بھی `number`، `string` یا `bigint` لے کر اسے سٹرنگ میں بدلتا ہے۔ اس کے بعد “-” کے نشان کے بغیر عدد infer کر کے لوٹاتا ہے، یا سٹرنگ بغیر بدلے لوٹا دیتا ہے۔

## حوالہ جات

- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)

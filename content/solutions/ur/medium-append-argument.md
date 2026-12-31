---
id: 191
title: Append Argument
lang: ur
level: medium
tags: arguments
origin: ghaiklor
---

## چیلنج

دیے گئے فنکشن ٹائپ `Fn` اور کسی بھی ٹائپ `A` کے لیے (یہاں “کسی بھی” کا مطلب ہے کہ ہم ٹائپ پر پابندی نہیں لگا رہے، میری مراد any ٹائپ سے نہیں 😉) ایک جینرک ٹائپ بنائیں جو پہلے آرگیومنٹ کے طور پر `Fn` اور دوسرے کے طور پر `A` لے، اور فنکشن ٹائپ `G` دے جو `Fn` جیسا ہی ہو، بس آخر میں آرگیومنٹ `A` جڑا ہو۔

مثال کے طور پر،

```typescript
type Fn = (a: number, b: string) => number

type Result = AppendArgument<Fn, boolean> 
// expected be (a: number, b: string, x: boolean) => number
```

> یہ سوال [@maciejsikora](https://github.com/maciejsikora) کے [اصل مضمون](https://dev.to/macsikora/advanced-typescript-exercises-question-4-495c) سے لیا گیا ہے

## حل

دلچسپ چیلنج ہے! اس میں ٹائپ انفرنس، ویری ایڈک ٹپل ٹائپ، کنڈیشنل ٹائپ، بہت سی مزے کی چیزیں ہیں۔

ہم فنکشن کے پیرامیٹر اور اس کا ریٹرن ٹائپ infer کرنے سے شروع کرتے ہیں۔ کنڈیشنل ٹائپ اس میں مدد کریں گے۔ ٹائپ infer ہونے کے بعد ہم اپنا فنکشن سگنیچر لوٹا سکتے ہیں، جو فی الحال ان پٹ کی نقل ہے:

```ts
type AppendArgument<Fn, A> = Fn extends (args: infer P) => infer R
  ? (args: P) => R
  : never;
```

ظاہر ہے یہ حل ابھی تیار نہیں۔ کیوں؟ کیونکہ ہم جانچ رہے ہیں کہ `Fn` کو ایک ہی پیرامیٹر `args` والے فنکشن کو تفویض کیا جا سکتا ہے۔ یہ درست نہیں، پیرامیٹر ایک سے زیادہ ہو سکتے ہیں یا بالکل نہیں۔

اسے ٹھیک کرنے کے لیے ہم سپریڈ پیرامیٹر استعمال کر سکتے ہیں:

```ts
type AppendArgument<Fn, A> = Fn extends (...args: infer P) => infer R
  ? (args: P) => R
  : never;
```

اب کنڈیشنل ٹائپ کی شرط درست ہوتی ہے، اس لیے ہم “true” شاخ میں جاتے ہیں، جہاں ٹائپ پیرامیٹر `P` (فنکشن کے پیرامیٹر) اور ٹائپ پیرامیٹر `R` (ریٹرن ٹائپ) ہیں۔ جو ہمیں چاہیے وہ ٹائپ پیرامیٹر `P` میں ہے۔ اب بس infer کیے ہوئے ٹائپ سے اپنا نیا فنکشن سگنیچر بنانا ہے:

```ts
type AppendArgument<Fn, A> = Fn extends (...args: infer P) => infer R
  ? (...args: [...P]) => R
  : never;
```

ہمارے پاس ایسا ٹائپ ہے جو ان پٹ فنکشن لے کر infer کیے ہوئے ٹائپ والا نیا فنکشن لوٹاتا ہے۔ اب ہم پیرامیٹروں کی فہرست میں مطلوبہ پیرامیٹر `A` شامل کر سکتے ہیں:

```ts
type AppendArgument<Fn, A> = Fn extends (...args: infer P) => infer R
  ? (...args: [...P, A]) => R
  : never;
```

## حوالہ جات

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
- [Rest parameters in function type](https://www.typescriptlang.org/docs/handbook/2/functions.html#rest-parameters-and-arguments)

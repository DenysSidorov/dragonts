---
id: 189
title: Awaited
lang: ur
level: easy
tags: promise
origin: ghaiklor
---

## چیلنج

اگر ہمارے پاس Promise جیسا لپٹا ہوا (wrapped) ٹائپ ہو تو اس کے اندر موجود ٹائپ کیسے حاصل کریں؟

مثال کے طور پر: اگر ہمارے پاس `Promise<ExampleType>` ہے تو ExampleType کیسے حاصل کریں؟

```ts
type ExampleType = Promise<string>

type Result = MyAwaited<ExampleType> // string
```

> یہ سوال [@maciejsikora](https://github.com/maciejsikora) کے [اصل مضمون](https://dev.to/macsikora/advanced-typescript-exercises-question-1-45k4) سے لیا گیا ہے

## حل

کافی دلچسپ چیلنج ہے، جس کے لیے TypeScript کی ایک ایسی سہولت جاننا ضروری ہے جسے، میری رائے میں، وہ اہمیت نہیں ملتی جس کی وہ حق دار ہے۔

لیکن یہ بتانے سے پہلے کہ میرا مطلب کیا ہے، چیلنج کو سمجھتے ہیں۔ مصنف ہم سے ٹائپ کو کھولنے (unwrap) کا کہتے ہیں۔ یہ کیا ہے؟ کسی ٹائپ کے اندر موجود ٹائپ کو نکالنا۔

ایک مثال سے دکھاتا ہوں۔ اگر آپ کے پاس `Promise<string>` ٹائپ ہے تو `Promise` کو کھولنے سے `string` ٹائپ ملے گا۔ ہم نے بیرونی ٹائپ سے اندرونی ٹائپ حاصل کر لیا۔

خیال رہے کہ ٹائپ کو ریکرسو طور پر بھی کھولنا ہے۔ مثلاً اگر ٹائپ `Promise<Promise<string>>` ہو تو `string` ٹائپ لوٹانا ہے۔

اب چیلنج کی طرف آتے ہیں۔ میں سب سے سادہ صورت سے شروع کروں گا۔ اگر ہمارے `Awaited` ٹائپ کو `Promise<string>` ملے تو `string` لوٹانا ہے، ورنہ خود `T`، کیونکہ وہ پرامس نہیں ہے:

```ts
type Awaited<T> = T extends Promise<string> ? string : T;
```

لیکن ایک مسئلہ ہے۔ اس طرح ہم `Promise` میں صرف سٹرنگ سنبھال سکتے ہیں، جبکہ ہمیں ہر صورت سنبھالنی ہے۔ تو یہ کیسے کریں؟ اگر ہمیں معلوم ہی نہیں کہ `Promise` میں کیا ہے تو اس سے ٹائپ کیسے لیں؟

اس کے لیے TypeScript میں کنڈیشنل ٹائپ کے اندر ٹائپ انفرنس موجود ہے! آپ کمپائلر سے کہہ سکتے ہیں، “سنو، جب تمہیں پتا چل جائے کہ ٹائپ کیا ہے تو اسے میرے ٹائپ پیرامیٹر میں رکھ دینا۔” آپ [کنڈیشنل ٹائپ میں ٹائپ انفرنس کے بارے میں یہاں](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-2-8.html#type-inference-in-conditional-types) مزید پڑھ سکتے ہیں۔

ٹائپ انفرنس جان لینے کے بعد ہم اپنا حل بہتر کر سکتے ہیں۔ کنڈیشنل ٹائپ میں `Promise<string>` جانچنے کے بجائے ہم `string` کی جگہ `infer R` رکھتے ہیں، کیونکہ ہمیں نہیں معلوم وہاں کیا ہونا چاہیے۔ ہمیں بس اتنا پتا ہے کہ یہ `Promise<T>` ہے جس کے اندر کوئی ٹائپ ہے۔

جیسے ہی TypeScript کو `Promise` کے اندر کا ٹائپ معلوم ہوتا ہے، وہ اسے ہمارے ٹائپ پیرامیٹر `R` میں رکھ دیتا ہے اور یہ “true” شاخ میں دستیاب ہو جاتا ہے۔ وہیں ہم اسے لوٹاتے ہیں:

```ts
type Awaited<T> = T extends Promise<infer R> ? R : T;
```

کام تقریباً مکمل ہے، لیکن `Promise<Promise<string>>` ٹائپ سے ہمیں `Promise<string>` ٹائپ ملتا ہے۔ اس لیے یہی عمل ریکرسو طور پر دہرانا ہے، جو خود `Awaited` ٹائپ کو استعمال کر کے ہو جاتا ہے:

```ts
type Awaited<T> = T extends Promise<infer R> ? Awaited<R> : T;
```

## حوالہ جات

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type Inference in Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)

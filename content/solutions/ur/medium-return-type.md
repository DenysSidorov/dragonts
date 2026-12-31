---
id: 2
title: Get Return Type
lang: ur
level: medium
tags: infer built-in
origin: ghaiklor
---

## چیلنج

بلٹ اِن جینرک `ReturnType<T>` کو استعمال کیے بغیر اسے بنائیں۔

مثال کے طور پر

```ts
const fn = (v: boolean) => {
  if (v)
    return 1
  else
    return 2
}

type a = MyReturnType<typeof fn> // should be "1 | 2"
```

## حل

[کنڈیشنل ٹائپ میں ٹائپ انفرنس](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types) کب استعمال کریں، اس کا موٹا اصول ہے: جب یقین نہ ہو کہ وہاں کون سا ٹائپ ہو گا۔ اس چیلنج میں بالکل یہی ہے۔ ہمیں فنکشن کا ریٹرن ٹائپ معلوم نہیں، اور اسے نکالنا ہے۔

ہمارے پاس ایسا فنکشن ہے جو ٹائپ سسٹم میں `() => void` جیسا دکھتا ہے۔ لیکن ہمیں نہیں معلوم کہ `void` کی جگہ کیا ہونا چاہیے۔ تو اسے `infer R` سے بدلتے ہیں، اور یہ حل کی طرف پہلا قدم ہو گا:

```ts
type MyReturnType<T> = T extends () => infer R ? R : T;
```

اگر ٹائپ `T` کو فنکشن کو تفویض کیا جا سکے تو اس کا ریٹرن ٹائپ infer کر کے لوٹاتے ہیں، ورنہ خود `T`۔ کافی سیدھا ہے۔

اس حل کا مسئلہ یہ ہے کہ پیرامیٹر والا فنکشن دینے پر اسے ہمارے ٹائپ `() => infer R` کو تفویض نہیں کیا جا سکتا۔

`...args: any[]` لگا کر بتاتے ہیں کہ ہم کوئی بھی پیرامیٹر لے سکتے ہیں اور ہمیں ان سے غرض نہیں:

```ts
type MyReturnType<T> = T extends (...args: any[]) => infer R ? R : T;
```

## حوالہ جات

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)

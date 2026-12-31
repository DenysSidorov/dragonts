---
id: 1978
title: Percentage Parser
lang: ur
level: medium
tags: parser
origin: ghaiklor
---

## چیلنج

PercentageParser<T extends string> بنائیں۔ T کو ریگولر ایکسپریشن `/^(\+|\-)?(\d*)?(\%)?$/` سے ملائیں اور تین میچ حاصل کریں۔

ساخت یہ ہونی چاہیے: [`جمع یا منفی`, `عدد`, `اکائی`]۔ اگر کچھ نہ ملے تو ڈیفالٹ خالی سٹرنگ ہے۔

مثال کے طور پر:

```ts
type PString1 = ""
type PString2 = "+85%"
type PString3 = "-85%"
type PString4 = "85%"
type PString5 = "85"

type R1 = PercentageParser<PString1> // expected ['', '', '']
type R2 = PercentageParser<PString2> // expected ["+", "85", "%"]
type R3 = PercentageParser<PString3> // expected ["-", "85", "%"]
type R4 = PercentageParser<PString4> // expected ["", "85", "%"]
type R5 = PercentageParser<PString5> // expected ["", "85", ""]
```

## حل

کچھ پارس کرنا واقعی دلچسپ کام ہے (کم از کم میرے لیے)۔ اگرچہ یہاں زیادہ کچھ نہیں کر سکتے، کیونکہ ہمارے پاس صرف ٹائپ سسٹم ہے۔ نسلوں تک یاد رہنے والا حل تو نہیں بنے گا، لیکن ٹھیک ٹھاک ضرور ہو گا۔

سٹرنگ سے تین چیزیں پارس کرنی ہیں: نشان، عدد اور فیصد کا نشان۔ حل سادہ رکھنے کے لیے کام کو تین الگ ٹائپ میں بانٹتے ہیں۔ پہلا ٹائپ سٹرنگ سے نشان نکالے گا، دوسرا عدد لوٹائے گا اور تیسرا فیصد کا نشان۔

پہلے نشان سے شروع کرتے ہیں۔ جانچنا ہے کہ سٹرنگ کا پہلا حرف جمع یا منفی کا نشان ہے یا نہیں۔ اس کے لیے پہلا حرف infer کرنا ہے:

```typescript
type ParseSign<T extends string> = T extends `${infer S}${any}` ? never : never;
```

ٹائپ پیرامیٹر `S` میں پہلا حرف ہونے پر ہم جانچ سکتے ہیں کہ وہ جمع یا منفی ہے یا نہیں۔ اگر ہے تو `S`، یعنی ابھی infer کیا ہوا نشان، لوٹاتے ہیں۔ باقی تمام صورتوں میں خالی سٹرنگ، یعنی نہ جمع ہے نہ منفی:

```typescript
type ParseSign<T extends string> = T extends `${infer S}${any}`
  ? S extends "+" | "-"
    ? S
    : ""
  : "";
```

اس طرح ہمیں ایسا ٹائپ ملا جو سٹرنگ میں نشان ہونے پر اسے لوٹاتا ہے۔ اب فیصد کے نشان کے لیے بھی یہی کر سکتے ہیں۔

جانچتے ہیں کہ آئی ہوئی سٹرنگ کے آخر میں فیصد کا نشان ہے یا نہیں:

```typescript
type ParsePercent<T extends string> = T extends `${any}%` ? never : never;
```

اگر فیصد کا نشان ہو تو... فیصد کا نشان لوٹاتے ہیں، ورنہ خالی سٹرنگ۔ بس اتنا ہی۔

```typescript
type ParsePercent<T extends string> = T extends `${any}%` ? "%" : "";
```

نشان نکالنے والے دو پارسر ہونے پر خود عدد کے بارے میں سوچ سکتے ہیں۔ سٹرنگ کا وہ حصہ infer کرنا ہے جو نشانوں کے بیچ ہے۔ مسئلہ یہ ہے کہ یہ نشان اختیاری ہیں۔

اختیاری حرف کے لیے وہی جانچ دہرانی ہے جو ہم پہلے کر چکے ہیں۔ کیوں؟ کیونکہ اگر نشان نہ ہٹائیں تو وہ عدد میں آ جائیں گے۔ ہمیں یہ نہیں چاہیے۔ نشان ہوں تو انہیں ہٹانا ہے، نہ ہوں تو نہیں۔

لیکن ہم خوش قسمت ہیں، یہ کام پچھلے پارسروں میں ہو چکا ہے۔ بس انہیں ملا کر عدد infer کرنا ہے:

```typescript
type ParseNumber<T extends string> =
  T extends `${ParseSign<T>}${infer N}${ParsePercent<T>}` ? never : never;
```

دیکھ رہے ہیں کیا ہو رہا ہے؟ پہلے ہم نشان پارس کرتے ہیں، اور اگر وہ ہو تو ایک نشان والا حرف ملتا ہے جو ٹیمپلیٹ لٹرل ٹائپ کا حصہ بن جاتا ہے۔ اس لیے infer ہونے والا حصہ نشان کے بغیر رہ جاتا ہے۔ فیصد کے نشان کے ساتھ بھی یہی ہے۔ وہ ہو تو ٹیمپلیٹ لٹرل ٹائپ کا حصہ بنے گا، infer ہونے والے حصے کا نہیں۔

اب صرف عدد بچا، جسے ہم `infer` سے infer کر رہے ہیں۔ اسے لوٹاتے ہیں:

```typescript
type ParseNumber<T extends string> =
  T extends `${ParseSign<T>}${infer N}${ParsePercent<T>}` ? N : "";
```

شرط لگاتا ہوں، آپ سمجھ گئے ہوں گے کہ انہیں کیسے ملانا ہے۔ چیلنج کی تفصیل کے مطابق تین عناصر والا ٹپل لوٹانا ہے۔ تو وہی کرتے ہیں اور اسے اپنے ٹائپ سے بھرتے ہیں:

```typescript
type PercentageParser<A extends string> = [
  ParseSign<A>,
  ParseNumber<A>,
  ParsePercent<A>,
];
```

مبارک ہو! ہم نے ٹائپ سسٹم میں ایک سادہ پارسر بنا لیا۔

## حوالہ جات

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)

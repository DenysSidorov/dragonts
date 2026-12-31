---
id: 298
title: Length of String
lang: ur
level: medium
tags: template-literal
origin: ghaiklor
---

## چیلنج

سٹرنگ لٹرل کی لمبائی نکالیں، جو `String#length` کی طرح کام کرے۔

## حل

پہلے میں نے ایک سیدھا سادہ حل آزمایا: انڈیکس ٹائپ سے `length` پراپرٹی لینا۔ سوچا، شاید TypeScript اتنا ہوشیار ہو کہ قدر دے دے:

```typescript
type LengthOfString<S extends string> = S["length"];
```

بدقسمتی سے نہیں۔ نکلنے والا ٹائپ `number` ہو گا، عددی لٹرل ٹائپ نہیں۔ اس لیے کچھ اور سوچنا ہو گا۔

کیوں نہ سٹرنگ کا پہلا حرف اور دُم ریکرسو طور پر تب تک infer کریں جب تک کوئی پہلا حرف نہ بچے؟ اس طرح ریکرشن ہی ہمارا گننے والا بن جائے گا۔ ایسا ٹائپ لکھنے سے شروع کرتے ہیں جو سٹرنگ کا پہلا حرف اور دُم infer کرے:

```typescript
type LengthOfString<S extends string> = S extends `${infer C}${infer T}`
  ? never
  : never;
```

ٹائپ پیرامیٹر `C` کو سٹرنگ کا پہلا حرف ملتا ہے اور `T` کو دُم۔ دُم کے ساتھ ٹائپ کو ریکرسو طور پر کال کرتے کرتے ہم آخرکار وہاں رکیں گے جہاں کوئی حرف نہیں:

```typescript
type LengthOfString<S extends string> = S extends `${infer C}${infer T}`
  ? LengthOfString<T>
  : never;
```

مسئلہ یہ ہے کہ گنتی کہاں رکھیں۔ ہم ایک اور ٹائپ پیرامیٹر لگا سکتے ہیں جو گنتی جمع کرے، لیکن TypeScript ٹائپ سسٹم میں اعداد پر کام کرنے کے ذرائع نہیں دیتا۔ کاش ایک اور ٹائپ پیرامیٹر لگا کر بس اس کی قدر بڑھا سکتے۔

اس کے بجائے ہم ٹائپ پیرامیٹر کو حروف کا ٹپل بنا سکتے ہیں اور ہر ریکرسو کال پر اس میں پہلا حرف ڈال سکتے ہیں:

```typescript
type LengthOfString<
  S extends string,
  A extends string[],
> = S extends `${infer C}${infer T}` ? LengthOfString<T, [C, ...A]> : never;
```

ہم سٹرنگ لٹرل ٹائپ کو اس کے حروف والے ٹپل میں “بدلتے” ہیں، جو ہمارے نئے ٹائپ پیرامیٹر میں رکھا ہے۔ جب کوئی حرف نہ بچے (ریکرشن کی بنیادی صورت) تو بس ٹپل کی لمبائی لوٹاتے ہیں:

```typescript
type LengthOfString<
  S extends string,
  A extends string[],
> = S extends `${infer C}${infer T}`
  ? LengthOfString<T, [C, ...A]>
  : A["length"];
```

ایک اور ٹائپ پیرامیٹر لانے سے ٹیسٹ ٹوٹ گئے، کیونکہ اب ٹائپ کو ایک کے بجائے دو پیرامیٹر چاہییں۔ اپنے ٹائپ پیرامیٹر کو ڈیفالٹ طور پر خالی ٹپل بنا کر اسے ٹھیک کرتے ہیں:

```typescript
type LengthOfString<
  S extends string,
  A extends string[] = [],
> = S extends `${infer C}${infer T}`
  ? LengthOfString<T, [C, ...A]>
  : A["length"];
```

## حوالہ جات

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
- [Index Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)

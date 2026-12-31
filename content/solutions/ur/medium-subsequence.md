---
id: 8987
title: Subsequence
lang: ur
level: medium
tags: union
origin: ghaiklor
---

## چیلنج

منفرد عناصر کا ایرے دیا گیا ہے، تمام ممکنہ ذیلی سلسلے لوٹائیں۔

ذیلی سلسلہ وہ سلسلہ ہے جو ایرے سے کچھ عناصر نکال کر یا کوئی بھی نکالے بغیر، باقی عناصر کی ترتیب بدلے بغیر، حاصل ہو۔

مثال کے طور پر:

```typescript
type A = Subsequence<[1, 2]> // [] | [1] | [2] | [1, 2]
```

## حل

یہ واقعی مشکل تھا۔ اسے حل کرتے ہوئے مجھے اس سے کافی ملتا جلتا ایک اور چیلنج یاد آیا: [Permutation](./medium-permutation.md)۔ وہاں ہم نے ٹپل کے ٹکڑے بنانے کے لیے ویری ایڈک ٹپل ٹائپ کے ساتھ ریکرشن استعمال کی تھی۔ لیکن اسی چیلنج پر توجہ رکھتے ہیں اور اسے قدم بہ قدم حل کرتے ہیں۔

ہمیشہ کی طرح، جس ٹائپ کو بنانا ہے اس کی خالی شکل سے شروع کروں گا:

```typescript
type Subsequence<T extends any[]> = any;
```

چیلنج کافی بڑا لگتا ہے، اس لیے میری تجویز ہے کہ پہلے اسے چھوٹے کاموں میں بانٹیں۔ “divide and conquer” کے راستے پر چلنے سے ٹائپ بنانا آسان ہو گا۔

فرض کریں ہمارے پاس ایک عنصر والا ٹپل ہے۔ اس کی قدر infer کرنے کے لیے کنڈیشنل ٹائپ استعمال کر سکتے ہیں:

```typescript
type Subsequence<T extends any[]> = T extends [infer I] ? never : never;
```

جب ٹائپ پیرامیٹر `T` میں ایک عنصر والا ٹپل ہو گا تو وہ ٹائپ پیرامیٹر `I` میں infer ہو گا۔ اس طرح ٹپل سے عنصر مل جاتا ہے اور اسے لوٹا سکتے ہیں:

```typescript
type Subsequence<T extends any[]> = T extends [infer I] ? I : never;
```

لیکن جب ٹپل میں کوئی عنصر نہ ہو تو خالی ٹپل لوٹا سکتے ہیں:

```typescript
type Subsequence<T extends any[]> = T extends [infer I] ? I : [];
```

اس ٹائپ سے ہم بغیر عنصر والے یا ایک عنصر والے ٹپل سنبھال سکتے ہیں۔ لیکن ان پٹ ٹپل میں ایک اور عنصر شامل کرتے ہی بات مشکل ہو جاتی ہے۔ ہمارا کنڈیشنل ٹائپ ایک سے زیادہ عناصر نہیں سنبھالے گا، اس لیے ٹپل کے باقی حصے کو ٹائپ پیرامیٹر `R` میں infer کرتے ہیں:

```typescript
type Subsequence<T extends any[]> = T extends [infer I, ...infer R] ? I : [];
```

اس وقت ہم نے ان پٹ ٹپل کو ٹائپ پیرامیٹر `I` میں ایک عنصر اور ٹائپ پیرامیٹر `R` میں باقی ٹپل میں بانٹ دیا ہے۔

چیلنج کے مطابق ذیلی سلسلے ٹپل کی شکل میں لوٹانے ہیں۔ اس لیے لوٹائے جانے والے ٹائپ `I` کو ٹپل میں لپیٹتے ہیں:

```typescript
type Subsequence<T extends any[]> = T extends [infer I, ...infer R] ? [I] : [];
```

ریکرشن کے بغیر صرف ایک ذیلی سلسلہ ہے، لیکن باقی ٹپل کے ذیلی سلسلے بھی شامل کرنے ہیں۔ اس کے لیے اسی ٹائپ کو باقی ٹپل پر، `I` والے عنصر کے بغیر، ریکرسو طور پر کال کرتے ہیں:

```typescript
type Subsequence<T extends any[]> = T extends [infer I, ...infer R]
  ? [I, ...Subsequence<R>]
  : [];
```

اب دوسرے سلسلے یونین ٹائپ میں شامل کرنے ہیں تاکہ تمام امکانات مل جائیں:

```typescript
type Subsequence<T extends any[]> = T extends [infer I, ...infer R]
  ? [I, ...Subsequence<R>] | Subsequence<R>
  : [];
```

ہمارے پاس جو ہے اسے صورتوں کے مطابق سمیٹتے ہیں:

- جب `T` خالی ٹپل ہو تو کنڈیشنل ٹائپ لاگو نہیں ہو گا اور خالی ٹپل لوٹے گا۔
- جب `T` ایک عنصر والا ٹپل ہو تو کنڈیشنل ٹائپ میل کھائے گا۔ وہ عنصر ٹائپ پیرامیٹر `I` میں infer ہو گا، جبکہ `R` خالی ٹپل ہو گا۔ خالی ٹپل کے ساتھ ٹائپ کو ریکرسو طور پر کال کرنے پر، جیسا پچھلے نکتے میں بتایا، خالی ٹپل لوٹے گا۔
- جب `T` میں ایک سے زیادہ عناصر ہوں تو یہ ٹپل کو چھوٹے ٹپل میں بانٹتا ہے اور اوپر کی دو بنیادی صورتیں آنے تک انہیں ریکرسو طور پر بھیجتا ہے۔ نتائج یونین ٹائپ میں جمع ہوتے جاتے ہیں۔

اس طرح ہم نے ٹپل کے ذیلی سلسلے لینے والا ٹائپ بنا لیا۔

## حوالہ جات

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Generic Constraints](https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-constraints)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
- [Union Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#union-types)

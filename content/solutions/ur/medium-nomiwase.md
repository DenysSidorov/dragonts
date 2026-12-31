---
id: 4260
title: AllCombinations
lang: ur
level: medium
tags: union
origin: ghaiklor
---

## چیلنج

ٹائپ `AllCombinations<S>` بنائیں جو سٹرنگ کے وہ تمام مجموعے لوٹائے جن میں `S` کا ہر حرف زیادہ سے زیادہ ایک بار استعمال ہو۔

مثال کے طور پر:

```ts
type AllCombinations_ABC = AllCombinations<'ABC'>;
// should be '' | 'A' | 'B' | 'C' | 'AB' | 'AC' | 'BA' | 'BC' | 'CA' | 'CB' | 'ABC' | 'ACB' | 'BAC' | 'BCA' | 'CAB' | 'CBA'
```

## حل

اسے حل کرنے میں مجھے کچھ وقت اور لوگوں کے کچھ اشارے لگے۔ کچھ جگہ یہ کافی مشکل نکلا۔ میں اسے جتنا ہو سکے قدم بہ قدم سمجھانے کی کوشش کروں گا، لیکن وعدہ نہیں کر سکتا کہ سب کچھ اچھی طرح سمجھا پاؤں گا، معذرت۔ تبصروں میں بات کریں اور اپنی وضاحتیں اور حل تجویز کریں، شکریہ!

ہمیں حروف کے مجموعے بنانے ہیں۔ سب سے پہلے حروف کی یونین لینے کا خیال آتا ہے، تاکہ میپڈ ٹائپ میں ان پر چل سکیں۔ سٹرنگ سے حروف کی یونین لینے کے لیے یہاں موجود دوسرا حل دیکھ سکتے ہیں: [StringToUnion](./medium-string-to-union.md)۔ میں یہاں تفصیل میں نہیں جاؤں گا۔ کچھ سمجھ نہ آئے تو [StringToUnion](./medium-string-to-union.md) کا حل دیکھیں۔

تو سٹرنگ سے حروف کی یونین لینے والا ٹائپ یہ ہے:

```typescript
type StringToUnion<S> = S extends `${infer C}${infer R}`
  ? C | StringToUnion<R>
  : never;

type R0 = StringToUnion<"ABCD">;
// type R0 = "A" | "B" | "C" | "D"
```

مختصراً، ہم سٹرنگ کو پہلے حرف اور باقی میں بانٹتے ہیں۔ پہلا حرف یونین کا آئٹم بنتا ہے، اور باقی ریکرسو طور پر اسی ٹائپ میں جاتا ہے۔ اس سے حروف کی یونین ملتی ہے، بالکل وہی جو چاہیے۔

حروف کی یونین ہو تو ان پر چلنا آسان ہو گا۔ جس ٹائپ کو بنانا ہے، اس کی خالی شکل سے شروع کرتے ہیں:

```typescript
type AllCombinations<S> = any;
```

یہاں ٹائپ پیرامیٹر `S` میں وہ سٹرنگ ہے جس کے ساتھ کام کرنا ہے۔ حروف کی یونین کے لیے ایک اور ٹائپ پیرامیٹر لگاتے ہیں اور اسے `U` کہتے ہیں:

```typescript
type AllCombinations<S, U = StringToUnion<S>> = any;
```

اب جب ہمارے ٹائپ کو `S` میں سٹرنگ دے کر کال کیا جائے گا تو ٹائپ پیرامیٹر `U` میں `S` کے حروف کی یونین ہو گی۔ یہاں سے اسے چلاتے ہیں:

```typescript
type R0 = AllCombinations<"ABCD">;
// type S = 'ABCD'
// type U = 'A' | 'B' | 'C' | 'D'
```

مجموعے بنانے کے لیے یونین سے ایک حرف لے کر اس کے آگے دوسرے مجموعے جوڑنے ہیں۔ یہ تب تک چلے گا جب تک حروف ختم نہ ہو جائیں۔ اس لیے ایسے کنڈیشنل ٹائپ سے شروع کریں گے جو جانچے کہ یونین خالی ہے یا نہیں۔ یاد رکھیں، حروف نہ ہونے پر `StringToUnion` ٹائپ `never` لوٹاتا ہے۔ یعنی یہاں دراصل `never` ٹائپ کی جانچ ہے:

```typescript
type AllCombinations<S, U = StringToUnion<S>> = U extends never ? never : never;
```

یونین خالی ہونے کا مطلب ہے کہ کوئی حرف نہیں بچا، اور ہم خالی سٹرنگ لوٹا سکتے ہیں:

```typescript
type AllCombinations<S, U = StringToUnion<S>> = U extends never ? "" : never;
```

ورنہ یونین سے ایک حرف اور باقی حروف لینے ہیں۔ یہ تقسیمی میپڈ ٹائپ سے آسانی سے ہو سکتا ہے۔ لیکن ایک ساتھ بہت کچھ نہ ہو، اس لیے ابھی ایسا میپڈ ٹائپ لگاتے ہیں جو بس حروف لوٹائے:

```typescript
type AllCombinations<S, U = StringToUnion<S>> = U extends never
  ? ""
  : { [C in U]: C };
```

اس ٹائپ سے ہمیں ایسا آبجیکٹ ٹائپ ملتا ہے جس کی کلیدیں اور قدریں سٹرنگ کے حروف ہیں۔ مثلاً:

```typescript
type R0 = AllCombinations<"ABCD">;
// type R0 = { A: "A"; } | { B: "B"; } | { C: "C"; } | { D: "D"; }
```

کمپائلر شکایت کرتا ہے: “Type 'U' is not assignable to type 'string | number | symbol'”۔ ٹائپ پیرامیٹر `U` پر جینرک پابندی لگا کر اسے ٹھیک کر سکتے ہیں:

```typescript
type AllCombinations<S, U extends string = StringToUnion<S>> = U extends never
  ? ""
  : { [C in U]: C };
```

اب ہر حرف کے لیے ایک پراپرٹی ہے، تو اکیلے حرف کی جگہ مجموعے رکھنا شروع کر سکتے ہیں۔ یعنی قدر میں `C` کی جگہ ایسی سٹرنگ چاہیے جو `C` سے شروع ہو اور اس کے بعد دوسرے مجموعے ہوں:

```typescript
type AllCombinations<S, U extends string = StringToUnion<S>> = U extends never
  ? ""
  : { [C in U]: `${C}${AllCombinations<never, never>}` };
```

لیکن `AllCombinations` ٹائپ کو ریکرسو طور پر کال کرتے وقت میں نے پیرامیٹروں میں دو `never` ٹائپ رکھ دیے۔ سوچتے ہیں کہ وہاں کیا ہونا چاہیے۔

پہلا ٹائپ پیرامیٹر `S` ان پٹ سٹرنگ ہے۔ اس مرحلے پر ہمیں اس کی پروا نہیں، کیونکہ اس کے حروف کی یونین ہمارے پاس ہے۔ دوسرا ٹائپ پیرامیٹر وہ حروف ہیں جن کے ساتھ کام کرنا ہے۔ ان میں سے ایک (`C`) پہلے ہی اپنی جگہ پر ہے، اس لیے اس کے بغیر باقی دینے ہیں۔ اس لیے یونین سے `C` نکالتے ہیں:

```typescript
type AllCombinations<S, U extends string = StringToUnion<S>> = U extends never
  ? ""
  : { [C in U]: `${C}${AllCombinations<never, Exclude<U, C>>}` };
```

چونکہ `U` یونین ہے، `never` ٹائپ سے جانچتے وقت یقینی بنانا ہے کہ کنڈیشنل ٹائپ اسے تقسیم نہ کرے۔ اس کے لیے دونوں کو مربع بریکٹ میں رکھتے ہیں۔ ورنہ `never` کی جانچ نہیں ہو گی۔ اس کے بارے میں ایک اور حل میں مزید پڑھ سکتے ہیں: [IsNever](./medium-isnever.md)۔

```typescript
type AllCombinations<S, U extends string = StringToUnion<S>> = [U] extends [
  never,
]
  ? ""
  : { [C in U]: `${C}${AllCombinations<never, Exclude<U, C>>}` };
```

اس وقت حروف کے مجموعے آبجیکٹ کی شکل میں ہیں۔ انہیں واپس یونین میں بدلنے کے لیے آبجیکٹ ٹائپ پر انڈیکسڈ ایکسس ٹائپ لگا کر `U` کی کلیدوں کا سب کچھ لے سکتے ہیں:

```typescript
type AllCombinations<S, U extends string = StringToUnion<S>> = [U] extends [
  never,
]
  ? ""
  : { [C in U]: `${C}${AllCombinations<never, Exclude<U, C>>}` }[U];
```

اس طرح ہمیں کلید اور قدر والا آبجیکٹ نہیں بلکہ آبجیکٹ کی تمام قدروں کی یونین ملی، یعنی ہمارے مجموعے۔

پہیلی کا آخری ٹکڑا ہماری یونین میں خالی سٹرنگ شامل کرنا ہے:

```typescript
type AllCombinations<S, U extends string = StringToUnion<S>> = [U] extends [
  never,
]
  ? ""
  : "" | { [C in U]: `${C}${AllCombinations<never, Exclude<U, C>>}` }[U];
```

دونوں ٹائپ والا پورا حل یہ ہے:

```typescript
type StringToUnion<S> = S extends `${infer C}${infer R}`
  ? C | StringToUnion<R>
  : never;

type AllCombinations<S, U extends string = StringToUnion<S>> = [U] extends [
  never,
]
  ? ""
  : "" | { [C in U]: `${C}${AllCombinations<never, Exclude<U, C>>}` }[U];
```

## حوالہ جات

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Generic Constraints](https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-constraints)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Distributive Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#distributive-conditional-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/2/template-literal-types.html)
- [Union Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#union-types)
- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)

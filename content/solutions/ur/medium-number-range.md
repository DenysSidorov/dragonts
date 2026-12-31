---
id: 8640
title: Number Range
lang: ur
level: medium
tags: union number
origin: ghaiklor
---

## چیلنج

کبھی کبھی ہم اعداد کی رینج محدود کرنا چاہتے ہیں... مثال کے طور پر۔

```ts
type result = NumberRange<2 , 9> //  | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 
```

## حل

مجھے حساب والے چیلنج پسند بھی ہیں اور ناپسند بھی۔ وہ مشکل ہیں اور جگاڑ پر ٹکے ہیں۔ مشکل ہونے کی وجہ سے پسند ہیں اور جگاڑ پر ٹکے ہونے کی وجہ سے ناپسند۔

خیر، اعداد سے شروع کرتے ہیں۔ ہمیں کچھ مخصوص اعداد کی یونین چاہیے۔ اس کے لیے لُک اَپ ٹائپ استعمال کر سکتے ہیں۔ مثلاً 0-5 رینج والا ٹپل ہو اور `number` ٹائپ سے لُک اَپ کریں تو یونین مل جائے گی:

```typescript
type R0 = [0, 1, 2, 3, 4, 5][number];
// R0 is 0 | 1 | 2 | 3 | 4 | 5
```

یعنی مطلوبہ اعداد والا ٹپل ہو تو چیلنج حل ہو سکتا ہے۔ اسے کیسے بنائیں؟

پہلے مخصوص لمبائی کا ٹپل بناتے ہیں۔ اسے بنانے والے ٹائپ کو `Tuple` کہتے ہیں۔ اس میں ایک ہی ٹائپ پیرامیٹر `L` ہو گا، جس سے ٹپل کی لمبائی بتائی جائے گی:

```typescript
type Tuple<L extends number> = any;
```

مثلاً ہمیں لمبائی 2 کا ٹپل بنانا ہے۔ تو ٹائپ پیرامیٹر `L` 2 ہو گا۔ اس کا موازنہ کس سے کرنا ہے؟

ٹپل ہو تو لُک اَپ ٹائپ سے `length` پراپرٹی لے سکتے ہیں۔ وہ ٹپل کی لمبائی عدد کی شکل میں دے گی۔ اگر ٹپل کی لمبائی ٹائپ پیرامیٹر `L` کے برابر ہو تو ٹپل تیار ہے:

```typescript
type Tuple<L extends number> = A["length"] extends L ? never : never;
```

تعریف میں ٹائپ پیرامیٹر `A` (جمع کنندہ) لگاتے ہیں اور اسے ڈیفالٹ طور پر خالی رکھتے ہیں، تاکہ `A` ڈیفائن نہ ہونے کی کمپائل خرابی ٹھیک ہو:

```typescript
type Tuple<L extends number, A extends never[] = []> = A["length"] extends L
  ? never
  : never;
```

اب جمع کنندہ کی لمبائی 0 ہے اور مطلوبہ 2، اس لیے شرط پوری نہیں ہوتی۔ ایسی صورت میں ہم خود کو ریکرسو طور پر کال کرتے ہیں اور جمع کنندہ میں ایک عنصر ڈالتے ہیں، جب تک اس کی لمبائی مطلوبہ نہ ہو جائے:

```typescript
type Tuple<L extends number, A extends never[] = []> = A["length"] extends L
  ? never
  : Tuple<L, [...A, never]>;
```

جمع کنندہ کی لمبائی پوری ہوتے ہی کنڈیشنل ٹائپ کی شرط پوری ہو جائے گی اور ہم اسے لوٹا سکتے ہیں:

```typescript
type Tuple<L extends number, A extends never[] = []> = A["length"] extends L
  ? A
  : Tuple<L, [...A, never]>;
```

اس ٹائپ کا استعمال کافی آسان ہے۔ مثلاً ٹپل کی لمبائی 5 دینے پر 5 never ملتے ہیں:

```typescript
type R0 = Tuple<5>;
// R0 is [never, never, never, never, never]
```

ہمارے پاس ایسا ٹائپ ہے جو مطلوبہ لمبائی کا، `never` ٹائپ سے بھرا ٹپل بناتا ہے۔ اب چیلنج پر واپس آتے ہیں۔

نچلا (L) اور اوپری (H) پیرامیٹر ہیں، جو رینج کا کم سے کم اور زیادہ سے زیادہ بتاتے ہیں:

```typescript
type NumberRange<L, H> = any;
```

`never` سے بھرا `L` لمبائی کا ٹپل بنانے پر 0-L رینج ملے گی، جسے ڈیفالٹ طور پر دوسرے جمع کنندہ `A` میں رکھتے ہیں:

```typescript
type NumberRange<
  L extends number,
  H extends number,
  A extends number[] = Tuple<L>,
> = any;
```

اب ہم `L` مقام پر ہیں اور ٹپل کو ان اصل اعداد سے بھرنا شروع کرنا ہے جنہیں بعد میں یونین میں لیں گے۔ ٹپل کی قدریں ان کے انڈیکس کے برابر ہیں، اس لیے سیدھے `length` پراپرٹی کو قدر بنا سکتے ہیں:

```typescript
type NumberRange<
  L extends number,
  H extends number,
  A extends number[] = Tuple<L>,
> = [...A, A["length"]];
```

تو `L` تک سب `never` ہیں، اور اب `L` سے آگے اصل اعداد مل رہے ہیں۔ اسے `H` مقام تک ریکرسو طور پر دہرانا ہے۔ اس لیے جانچتے ہیں کہ جمع کنندہ کی لمبائی `H` کے برابر ہے یا نہیں، اور نہیں تو ریکرشن:

```typescript
type NumberRange<
  L extends number,
  H extends number,
  A extends number[] = Tuple<L>,
> = A["length"] extends H ? never : NumberRange<L, H, [...A, A["length"]]>;
```

اس وقت ہمارے پاس ایسا ٹپل ہے جس میں `L` مقام تک `never` ٹائپ اور `H` مقام تک اصل اعداد ہیں۔ اب بس لمبائی `H` کے برابر ہونے پر بنا ہوا جمع کنندہ لوٹانا ہے:

```typescript
type NumberRange<
  L extends number,
  H extends number,
  A extends number[] = Tuple<L>,
> = A["length"] extends H ? A : NumberRange<L, H, [...A, A["length"]]>;
```

لیکن جمع کنندہ میں آخری آئٹم نہیں ہے۔ اس لیے `length` کی قدر بھی ٹپل میں شامل کرتے ہیں:

```typescript
type NumberRange<
  L extends number,
  H extends number,
  A extends number[] = Tuple<L>,
> = A["length"] extends H
  ? [...A, A["length"]]
  : NumberRange<L, H, [...A, A["length"]]>;
```

اب مطلوبہ ٹپل ہمارے پاس ہے۔ اس میں `0` سے `L` تک `never` ٹائپ اور `L` سے `H` تک اعداد ہیں۔ یونین میں `never` ٹائپ نظر انداز ہو جاتے ہیں، اس لیے فکر نہیں۔ آخری قدم `number` ٹائپ سے لُک اَپ کر کے یونین لینا ہے:

```typescript
type NumberRange<
  L extends number,
  H extends number,
  A extends number[] = Tuple<L>,
> = A["length"] extends H
  ? [...A, A["length"]][number]
  : NumberRange<L, H, [...A, A["length"]]>;
```

`Tuple` ٹائپ سمیت پورا حل:

```typescript
type Tuple<L extends number, A extends never[] = []> = A["length"] extends L
  ? A
  : Tuple<L, [...A, never]>;

type NumberRange<
  L extends number,
  H extends number,
  A extends number[] = Tuple<L>,
> = A["length"] extends H
  ? [...A, A["length"]][number]
  : NumberRange<L, H, [...A, A["length"]]>;
```

مجھے پتا ہے، شروع میں یہ سب سمجھنا مشکل ہے۔ وقت لیں، کئی بار پڑھیں، کوڈ کے ساتھ چلیں، اور جلد ہی سمجھ آ جائے گا۔

## حوالہ جات

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Generic Constraints](https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-constraints)
- [Indexed Access Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)

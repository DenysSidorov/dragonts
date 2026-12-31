---
id: 4499
title: Chunk
lang: ur
level: medium
tags: tuple
origin: ghaiklor
---

## چیلنج

کیا آپ `lodash` کو جانتے ہیں؟ `Chunk` اس کا ایک بہت مفید فنکشن ہے، چلیں اسے بناتے ہیں۔ `Chunk<T, N>` دو لازمی ٹائپ پیرامیٹر لیتا ہے: `T` کو `ٹپل` اور `N` کو `مکمل عدد >=1` ہونا چاہیے

```ts
type exp1 = Chunk<[1, 2, 3], 2> // expected to be [[1, 2], [3]]
type exp2 = Chunk<[1, 2, 3], 4> // expected to be [[1, 2, 3]]
type exp3 = Chunk<[1, 2, 3], 1> // expected to be [[1], [2], [3]]
```

## حل

یہ چیلنج میرے لیے خاصا کٹھن تھا۔ لیکن آخر میں مجھے ایسا حل ملا جسے، میری رائے میں، سمجھنا آسان ہے۔ ہم ایک ابتدائی ٹائپ سے شروع کرتے ہیں جو معاہدہ بتاتا ہے:

```typescript
type Chunk<T, N> = any;
```

ہمیں ٹپل کے ٹکڑے جمع کرنے ہیں، اس لیے ایک اختیاری ٹائپ پیرامیٹر `A` رکھنا مناسب لگتا ہے جو `N` سائز کا ٹکڑا جمع کرے۔ ڈیفالٹ طور پر ٹائپ پیرامیٹر `A` خالی ٹپل ہو گا:

```typescript
type Chunk<T, N, A extends unknown[] = []> = any;
```

عارضی ٹکڑے کے لیے خالی جمع کنندہ ہونے پر ہم `T` کو حصوں میں بانٹنا شروع کر سکتے ہیں۔ حصے یہ ہیں: ٹپل کا پہلا عنصر اور باقی سب:

```typescript
type Chunk<T, N, A extends unknown[] = []> = T extends [infer H, ...infer T]
  ? never
  : never;
```

ٹپل `T` کے حصے ملنے کے بعد ہم جانچ سکتے ہیں کہ جمع کنندہ کا سائز مطلوبہ ہے یا نہیں۔ اس کے لیے اس کے ٹائپ کی `length` پراپرٹی دیکھتے ہیں۔ یہ کام کرتا ہے، کیونکہ ٹائپ پیرامیٹر `A` پر جینرک پابندی بتاتی ہے کہ وہ ٹپل ہے۔

```typescript
type Chunk<T, N, A extends unknown[] = []> = T extends [infer H, ...infer T]
  ? A["length"] extends N
    ? never
    : never
  : never;
```

اگر جمع کنندہ خالی ہو یا اس میں کافی آئٹم نہ ہوں تو مطلوبہ سائز ہونے تک `T` کو کاٹتے رہنا ہے۔ اس کے لیے نئے جمع کنندہ کے ساتھ `Chunk` ٹائپ کو ریکرسو طور پر کال کرتے ہیں۔ اس جمع کنندہ میں پچھلا `A` اور `T` کا آئٹم `H` ڈالتے ہیں:

```typescript
type Chunk<T, N, A extends unknown[] = []> = T extends [infer H, ...infer T]
  ? A["length"] extends N
    ? never
    : Chunk<T, N, [...A, H]>
  : never;
```

ریکرسو کال تب تک چلتی ہے جب تک جمع کنندہ کا سائز مطلوبہ `N` نہ ہو جائے۔ ٹھیک تبھی جمع کنندہ `A` میں درست سائز کے ساتھ تمام عناصر ہوتے ہیں۔ یہ ہمارا پہلا ٹکڑا ہے جسے نتیجے میں رکھنا ہے۔ اس لیے جمع کنندہ والا نیا ٹپل لوٹاتے ہیں:

```typescript
type Chunk<T, N, A extends unknown[] = []> = T extends [infer H, ...infer T]
  ? A["length"] extends N
    ? [A]
    : Chunk<T, N, [...A, H]>
  : never;
```

ایسا کرنے پر ہم ٹپل `T` کا باقی حصہ چھوڑ دیتے ہیں۔ اس لیے نتیجے `[A]` میں ایک اور ریکرسو کال شامل کرنی ہے جو جمع کنندہ کو خالی کر کے وہی عمل دوبارہ شروع کرے:

```typescript
type Chunk<T, N, A extends unknown[] = []> = T extends [infer H, ...infer T]
  ? A["length"] extends N
    ? [A, Chunk<T, N>]
    : Chunk<T, N, [...A, H]>
  : never;
```

ریکرشن کا یہ جادو تب تک چلتا ہے جب تک ٹپل `T` میں عناصر باقی ہوں۔ جب نہ رہیں تو جمع کنندہ میں جو بچا ہو وہ لوٹا دیتے ہیں۔ وجہ یہ ہے کہ جمع کنندہ کا سائز `N` سے کم بھی ہو سکتا ہے۔ تب اسے نہ لوٹانے کا مطلب ہے آئٹم کھو دینا۔

```typescript
type Chunk<T, N, A extends unknown[] = []> = T extends [infer H, ...infer T]
  ? A["length"] extends N
    ? [A, Chunk<T, N>]
    : Chunk<T, N, [...A, H]>
  : [A];
```

ایک اور صورت ہے جہاں ہم عنصر `H` کھو دیتے ہیں: جب جمع کنندہ کا سائز پورا ہو گیا، لیکن infer کیا ہوا `H` چھوڑ دیا گیا۔ ہمارے ٹکڑوں سے کچھ عناصر غائب ہو جاتے ہیں، جو درست نہیں۔ اسے ٹھیک کرنے کے لیے، جمع کنندہ کا سائز `N` ہونے پر عنصر `H` کو نہیں بھولنا:

```typescript
type Chunk<T, N, A extends unknown[] = []> = T extends [infer H, ...infer T]
  ? A["length"] extends N
    ? [A, Chunk<[H, ...T], N>]
    : Chunk<T, N, [...A, H]>
  : [A];
```

یہ حل کچھ صورتیں سنبھالتا ہے، جو زبردست ہے۔ لیکن (ریکرسو کالوں کی وجہ سے) `Chunk` ٹائپ ٹپل کے اندر ٹپل کے اندر ٹپل لوٹاتا ہے۔ اس سے بچنے کے لیے `Chunk<[H, ...T], N>` میں سپریڈ لگاتے ہیں:

```typescript
type Chunk<T, N, A extends unknown[] = []> = T extends [infer H, ...infer T]
  ? A["length"] extends N
    ? [A, ...Chunk<[H, ...T], N>]
    : Chunk<T, N, [...A, H]>
  : [A];
```

تمام ٹیسٹ پاس ہو گئے! ہرا... سوائے خالی ٹپل والی سرحدی صورت کے۔ اسے جانچنے کے لیے کنڈیشنل ٹائپ لگا سکتے ہیں۔ اگر بنیادی صورت میں جمع کنندہ خالی نکلے تو خالی ٹپل لوٹاتے ہیں۔ ورنہ پہلے کی طرح جمع کنندہ لوٹاتے ہیں:

```typescript
type Chunk<T, N, A extends unknown[] = []> = T extends [infer H, ...infer T]
  ? A["length"] extends N
    ? [A, ...Chunk<[H, ...T], N>]
    : Chunk<T, N, [...A, H]>
  : A[number] extends never
  ? []
  : [A];
```

ٹائپ سسٹم میں lodash کا `.chunk()` فنکشن بنانے کے لیے بس اتنا ہی چاہیے!

## حوالہ جات

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Generic Constraints](https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-constraints)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
- [Indexed Access Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)

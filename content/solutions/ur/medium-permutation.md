---
id: 296
title: Permutation
lang: ur
level: medium
tags: union
origin: ghaiklor
---

## چیلنج

ترتیبوں (permutation) کا ٹائپ بنائیں جو یونین ٹائپ کو ایسے ایرے میں بدلے جس میں یونین کی ترتیبیں ہوں۔

```typescript
type perm = Permutation<'A' | 'B' | 'C'>; // ['A', 'B', 'C'] | ['A', 'C', 'B'] | ['B', 'A', 'C'] | ['B', 'C', 'A'] | ['C', 'A', 'B'] | ['C', 'B', 'A']
```

## حل

میرے پسندیدہ چیلنجوں میں سے ایک۔ پہلی نظر میں یہ بہت پیچیدہ لگتا ہے، لیکن ہے نہیں۔

حل سمجھنے کے لیے میں آپ کو [“تقسیم کرو اور فتح کرو” (divide and conquer) الگورتھم](https://en.wikipedia.org/wiki/Divide-and-conquer_algorithm) کے بارے میں بتاتا ہوں۔ اگر پورے کام کا حل نہ ملے تو اس کے ایک حصے کا حل ڈھونڈیں۔ تمام عناصر کی ترتیبیں ڈھونڈنے کے بجائے 0 یا 1 عنصر سے شروع کرتے ہیں۔

اگر `T` کو `never` ملے تو بس خالی ایرے لوٹاتے ہیں۔ مطلب کوئی عنصر نہیں، اس لیے ترتیب بھی نہیں، یعنی خالی ایرے۔ ورنہ `T` میں ایک عنصر ہے، اور جیسا ہم جانتے ہیں، ایک عنصر کی ترتیب وہی عنصر ہے۔ اسے کنڈیشنل ٹائپ میں لکھتے ہیں:

```typescript
type Permutation<T> = T extends never ? [] : [T];
```

اوپر کے حل سے ایک ٹیسٹ تو ابھی پاس ہو جاتا ہے، جو ایک عنصر والی یونین کی درست ترتیب جانچتا ہے۔ بالکل منصوبے کے مطابق۔

لیکن دو عناصر کی ترتیبیں کیسے ڈھونڈیں؟ وہی “divide and conquer”۔ مثلاً ہمیں `Permutation<‘A’ | ‘B’>` ڈھونڈنا ہے، تو کیا کریں؟ پہلا عنصر `A` لے کر یونین کے باقی حصے کی ترتیب ڈھونڈنی ہے، یہاں `Permutation<‘B’>`۔ دوسرے عنصر `B` کے ساتھ بھی یہی۔ عنصر `B` لیتے ہیں اور `Permutation<‘A’>` ڈھونڈتے ہیں۔ اور یہ تو ہمیں پہلے سے آتا ہے!

اسے تصویر کی طرح دکھانے کی کوشش کرتا ہوں:

```text
Permutation<‘A’ | ‘B’> -> [‘A’, ...Permutation<‘B’>] + [‘B’, ...Permutation<‘A’>] -> [‘A’, ‘B’] + [‘B’, ‘A’]
```

یعنی ریکرشن میں چاہے جتنا گہرا جائیں، آخرکار اس کی بنیادی صورت پر رکیں گے۔ بنیادی صورت وہ ہے جہاں ایک عنصر کی ترتیب ڈھونڈنی ہو، اور اس کا جواب ہمیں معلوم ہے۔

اب اسے ٹائپ سسٹم میں کیسے لکھیں؟ TypeScript میں کنڈیشنل ٹائپ یونین پر تقسیمی ہوتے ہیں۔ جب ہم `T extends Some<T>` لکھتے ہیں اور `T` یونین ہو، تو TypeScript دراصل یونین `T` کا ہر عنصر لے کر اس پر شرط لگاتا ہے۔ `T extends infer U ? U : never` لکھ کر ہم یونین پر چل سکتے ہیں اور اس سے عناصر لے سکتے ہیں۔ اس طرح ریکرسو کالوں سے عناصر نکالے جا سکتے ہیں۔

یونین کے عناصر اور ریکرشن سے کیا نکالنا ہے، یہ جاننے کے بعد ہم “divide and conquer” بنا سکتے ہیں۔ `[T]` والی صورت کو اپنے الگورتھم سے بدلتے ہیں:

```typescript
type Permutation<T> = T extends never
  ? []
  : T extends infer U
  ? [U, ...Permutation<Exclude<T, U>>]
  : [];
```

حل کے قریب ہیں۔ اصولاً تو اسے کام کرنا چاہیے، مگر نہیں کرتا۔ کیا گڑبڑ ہوئی؟ ترتیبوں کی جگہ `never` ملتا ہے۔ تھوڑی چھان بین کے بعد پتا چلا کہ `T` کو ایرے میں لپیٹنا ہے:

```typescript
type Permutation<T> = [T] extends [never]
  ? []
  : T extends infer U
  ? [U, ...Permutation<Exclude<T, U>>]
  : [];
```

اب سب سے الٹی لگنے والی بات بچی ہے، اور سچ کہوں تو مجھے اب بھی سمجھ نہیں آیا کہ وہاں کیا ہوتا ہے۔ ہمارے معاملے میں `T extends infer U` ویسے کام نہیں کرتا جیسا میں نے سوچا تھا۔ میں دنگ رہ گیا جب صرف ٹائپ پیرامیٹر `T` کو دوسرے میں نقل کرنے سے مسئلہ حل ہو گیا:

```typescript
type Permutation<T, C = T> = [T] extends [never]
  ? []
  : C extends infer U
  ? [U, ...Permutation<Exclude<T, U>>]
  : [];
```

## حوالہ جات

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)

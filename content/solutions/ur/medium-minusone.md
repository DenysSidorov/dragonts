---
id: 2257
title: MinusOne
lang: ur
level: medium
tags: math
origin: ghaiklor
---

## چیلنج

ٹائپ کی شکل میں ایک عدد (ہمیشہ مثبت) دیا گیا ہے۔ آپ کے ٹائپ کو اس سے ایک کم عدد لوٹانا چاہیے۔

مثال کے طور پر:

```ts
type Zero = MinusOne<1> // 0
type FiftyFour = MinusOne<55> // 54
```

## حل

یہ واقعی مشکل کام ہے۔ TypeScript عددی لٹرل ٹائپ کے ساتھ کام کرنے کے لیے کچھ نہیں دیتا، بالکل کچھ نہیں۔

اس لیے کوئی جگاڑ کرنا ہو گا، اور مجھے نہیں لگتا کہ اس میں مزہ آئے گا۔ سمجھ لیں کہ یہ حل کافی جگاڑ والا ہو گا، اور (لکھتے وقت) مجھے نہیں معلوم کہ اس سے بہتر طریقے ہیں یا نہیں۔

میں نے خود سے پوچھا، “ہم نے عددی لٹرل ٹائپ کے ساتھ کہاں کام کیا، بغیر انہیں لٹرل ٹائپ لکھے؟” مجھے ایک ہی جواب سوجھا: ٹپل!

کچھ چیلنجوں میں ہم نے ٹپل کے ساتھ کام کیا اور انڈیکسڈ ایکسس ٹائپ سے ان کی لمبائی لی۔ سنٹیکس یاد ہے؟ بس اتنا سا: ٹپل پر سیدھے `length` پراپرٹی لینا۔

تو میں نے سوچا، ہم مطلوبہ لمبائی (یعنی ان پٹ عدد) کا ٹپل بنائیں اور اس سے آخری عنصر کے بغیر والا حصہ infer کریں۔ پھر infer کیے ہوئے ٹپل کی لمبائی لیں، جو ایک عنصر چھوٹا ہے۔

مطلوبہ لمبائی کا ٹپل بنانے والے مددگار ٹائپ سے شروع کرتے ہیں۔ اسے `Tuple` کہتے ہیں:

```typescript
type Tuple<L extends number, T extends unknown[] = []> = never;
```

یہ ٹپل کی لمبائی اور ایک عارضی جمع کنندہ لیتا ہے جس میں خود ٹپل رہتا ہے۔ اب جانچنا ہے کہ عارضی جمع کنندہ کی لمبائی مطلوبہ ہے یا نہیں۔ اس کے لیے اس کی `length` پراپرٹی لے کر مطلوبہ لمبائی سے موازنہ کرتے ہیں:

```typescript
type Tuple<L extends number, T extends unknown[] = []> = T["length"] extends L
  ? never
  : never;
```

مطلوبہ لمبائی کا ٹپل ملتے ہی اسے لوٹاتے ہیں:

```typescript
type Tuple<L extends number, T extends unknown[] = []> = T["length"] extends L
  ? T
  : never;
```

لیکن جب تک مطلوبہ ٹپل نہ ہو، اسے کسی طرح بنانا ہو گا۔ اس کے لیے ریکرسو ٹائپ لگا کر عارضی جمع کنندہ میں ایک عنصر جوڑتے ہیں۔ ایسا تب تک کرتے ہیں جب تک اس میں مطلوبہ تعداد میں عناصر نہ ہو جائیں:

```typescript
type Tuple<L extends number, T extends unknown[] = []> = T["length"] extends L
  ? T
  : Tuple<L, [...T, unknown]>;
```

اب مثلاً `5` پیرامیٹر دے کر ٹائپ کو کال کریں تو 5 `unknown` عناصر والا ٹپل ملے گا۔ اس ٹپل کی `length` پراپرٹی لینے پر عددی لٹرل ٹائپ `5` ملتا ہے۔ بالکل وہی جو چاہیے تھا۔

ایسے ٹپل سے عددی لٹرل ٹائپ `4` کیسے ملے؟ آخری عنصر کے بغیر والا حصہ infer کر کے!

```typescript
type MinusOne<T extends number> = Tuple<T> extends [...infer L, unknown]
  ? never
  : never;
```

اس ساخت سے ٹائپ پیرامیٹر `L` میں آخری `unknown` عنصر کے بغیر والا ٹپل ملے گا۔ یعنی ایک عنصر چھوٹا ٹپل۔

اب بس `length` پراپرٹی کا ٹائپ لوٹانا ہے:

```typescript
type MinusOne<T extends number> = Tuple<T> extends [...infer L, unknown]
  ? L["length"]
  : never;
```

اس طرح ہم نے ٹائپ سسٹم میں ایک سادہ تفریق بنا لی۔ مثلاً `MinusOne<5>` کال کرنے پر نتیجہ ٹائپ لٹرل `4` ہو گا۔

```typescript
type Tuple<L extends number, T extends unknown[] = []> = T["length"] extends L
  ? T
  : Tuple<L, [...T, unknown]>;
type MinusOne<T extends number> = Tuple<T> extends [...infer L, unknown]
  ? L["length"]
  : never;
```

لیکن خیال رہے کہ TypeScript کے حالیہ ورژن میں ریکرسو کالوں کی جانچ شامل کی گئی ہے۔ اس لیے سچ کہوں تو 50 سے بڑے اعداد والے ٹیسٹ ہم پاس نہیں کرتے۔ یعنی میں اسے واقعی حل نہیں کہہ سکتا۔

اگر آپ کے پاس بہتر خیال ہو تو وضاحت کے ساتھ تبصرے میں ضرور لکھیں۔ شکریہ!

## حوالہ جات

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Indexed Access Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)

---
id: 949
title: AnyOf
lang: ur
level: medium
tags: array
origin: ghaiklor
---

## چیلنج

ٹائپ سسٹم میں Python جیسا `any` فنکشن بنائیں۔ ٹائپ ایک ایرے لیتا ہے اور ایرے کا کوئی عنصر درست ہو تو `true` لوٹاتا ہے۔ ایرے خالی ہو تو `false` لوٹائیں۔

مثال کے طور پر:

```ts
type Sample1 = AnyOf<[1, "", false, [], {}]> // expected to be true.
type Sample2 = AnyOf<[0, "", false, [], {}]> // expected to be false.
```

## حل

یہ چیلنج دیکھتے ہی میرا پہلا خیال [تقسیمی کنڈیشنل ٹائپ](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#distributive-conditional-types) استعمال کرنے کا تھا۔

`T[number]` سے ہم ٹپل کے تمام عناصر کی یونین لے سکتے ہیں۔ عناصر کی یونین پر چلنے سے `false` یا `true` ٹائپ کی یونین ملتی ہے۔ اگر تمام عناصر سے `false` ملے تو نتیجہ `false` لٹرل ٹائپ ہے۔ لیکن ایک بھی `true` جیسا عنصر ہو تو `true` لٹرل ٹائپ آ جاتا ہے۔ تب ہماری یونین میں `false` اور `true` دونوں ہوں گے، جو مل کر `boolean` بنتے ہیں۔ یونین کے نتیجے کا `false` لٹرل ٹائپ سے موازنہ بتا دیتا ہے کہ کوئی `true` عنصر تھا یا نہیں۔

لیکن اس کا کوڈ کافی عجیب نکلا۔ مجھے یہ پسند نہیں آیا، دیکھیں:

```typescript
type AnyOf<T extends readonly any[], I = T[number]> = (
  I extends any ? (I extends Falsy ? false : true) : never
) extends false
  ? false
  : true;
```

تو میں سوچنے لگا، کیا اسے سنبھالنے میں آسان بنایا جا سکتا ہے؟ پتا چلا کہ ہاں۔ ٹپل ٹائپ سے انفرنس اور ویری ایڈک ٹپل ٹائپ کا ملاپ یاد کریں۔ ہم نے انہیں [Last](./medium-last.md)، [Pop](./medium-pop.md) اور ایسے دوسرے چیلنج حل کرتے وقت استعمال کیا تھا۔

ہم ٹپل سے ایک عنصر اور باقی سب کو infer کرنے سے شروع کرتے ہیں:

```typescript
type AnyOf<T extends readonly any[]> = T extends [infer H, ...infer T]
  ? never
  : never;
```

کیسے جانچیں کہ infer کیا ہوا عنصر `H` غلط جیسا (falsy) ہے؟ پہلے ایسا ٹائپ بنا سکتے ہیں جو falsy ٹائپ ظاہر کرے۔ اسے `Falsy` کہتے ہیں:

```typescript
type Falsy = 0 | "" | false | [] | { [P in any]: never };
```

جب falsy قدروں والا ٹائپ موجود ہو تو ہم کنڈیشنل ٹائپ سے جانچ سکتے ہیں کہ `H` اس ٹائپ کو extend کرتا ہے یا نہیں:

```typescript
type AnyOf<T extends readonly any[]> = T extends [infer H, ...infer T]
  ? H extends Falsy
    ? never
    : never
  : never;
```

اگر عنصر falsy ہو تو کیا کریں؟ مطلب یہ کہ ہم اب بھی دیکھ رہے ہیں کہ کم از کم ایک truthy عنصر ہے یا نہیں۔ اس لیے ریکرسو طور پر آگے بڑھتے ہیں:

```typescript
type AnyOf<T extends readonly any[]> = T extends [infer H, ...infer T]
  ? H extends Falsy
    ? AnyOf<T>
    : never
  : never;
```

آخرکار جب نظر آئے کہ عنصر falsy نہیں، تو وہ truthy ہے۔ اب ریکرشن جاری رکھنے کا کوئی فائدہ نہیں، کیونکہ ہمیں پتا ہے کہ truthy عنصر موجود ہے۔ اس لیے `true` لٹرل ٹائپ لوٹا کر ریکرشن سے نکل آتے ہیں:

```typescript
type AnyOf<T extends readonly any[]> = T extends [infer H, ...infer T]
  ? H extends Falsy
    ? AnyOf<T>
    : true
  : never;
```

آخری حالت وہ ہے جب ٹپل خالی ہو۔ تب ہمارا انفرنس کام نہیں کرے گا، یعنی یقیناً کوئی truthy عنصر نہیں۔ ایسی صورت میں `false` لوٹا سکتے ہیں:

```typescript
type AnyOf<T extends readonly any[]> = T extends [infer H, ...infer T]
  ? H extends Falsy
    ? AnyOf<T>
    : true
  : false;
```

اس طرح ہم نے ٹائپ سسٹم میں `AnyOf` فنکشن بنایا۔ حوالے کے لیے پورا کوڈ یہ ہے:

```typescript
type Falsy = 0 | "" | false | [] | { [P in any]: never };

type AnyOf<T extends readonly any[]> = T extends [infer H, ...infer T]
  ? H extends Falsy
    ? AnyOf<T>
    : true
  : false;
```

## حوالہ جات

- [Union Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#union-types)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)

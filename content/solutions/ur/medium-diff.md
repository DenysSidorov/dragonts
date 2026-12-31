---
id: 645
title: Diff
lang: ur
level: medium
tags: object
origin: ghaiklor
---

## چیلنج

ایسا `Object` نکالیں جو `O` اور `O1` کا فرق ہو

## حل

ظاہر ہے اس چیلنج میں ہمیں آبجیکٹ کے ساتھ کام کرنا ہے۔ اس لیے غالباً یہاں میپڈ ٹائپ کام آئیں گے۔

ایسے میپڈ ٹائپ سے شروع کرتے ہیں جس میں ہم دونوں آبجیکٹ کی پراپرٹیوں کی یونین پر چلتے ہیں۔ آخر فرق نکالنے سے پہلے دونوں آبجیکٹ کی تمام پراپرٹیاں جمع کرنی ہیں۔

```typescript
type Diff<O, O1> = { [P in keyof O | keyof O1]: never };
```

پراپرٹیوں پر چلتے ہوئے جانچنا ہے کہ پراپرٹی `O` میں ہے یا `O1` میں۔ اس لیے یہاں کنڈیشنل ٹائپ لگانا ہے تاکہ معلوم ہو قدر کا ٹائپ کہاں سے لینا ہے۔

```typescript
type Diff<O, O1> = {
  [P in keyof O | keyof O1]: P extends keyof O
    ? O[P]
    : P extends keyof O1
    ? O1[P]
    : never;
};
```

زبردست! ہمارے پاس ایسا آبجیکٹ ہے جو دونوں آبجیکٹ کی تمام پراپرٹیوں کی یونین ہے۔ آخری قدم وہ پراپرٹیاں نکالنا ہے جو دونوں میں موجود ہیں۔

دونوں آبجیکٹ میں موجود تمام پراپرٹیاں کیسے ملیں؟ انٹرسیکشن ٹائپ سے! ہم انٹرسیکشن ٹائپ لیتے ہیں اور اسے اپنے میپڈ ٹائپ `P` سے نکال دیتے ہیں۔

```typescript
type Diff<O, O1> = {
  [P in keyof O | keyof O1 as Exclude<P, keyof O & keyof O1>]: P extends keyof O
    ? O[P]
    : P extends keyof O1
    ? O1[P]
    : never;
};
```

## حوالہ جات

- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Key remapping in Mapped Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#key-remapping-in-mapped-types)
- [Union Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#union-types)
- [Intersection Types](https://www.typescriptlang.org/docs/handbook/2/objects.html#intersection-types)
- [Index Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [keyof and Lookup Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-2-1.html#keyof-and-lookup-types)

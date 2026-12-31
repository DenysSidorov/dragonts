---
id: 5821
title: MapTypes
lang: ur
level: medium
tags: map object utils
origin: ghaiklor
---

## چیلنج

`MapTypes<T, R>` بنائیں جو آبجیکٹ T کے ٹائپ کو ٹائپ R میں بتائے گئے دوسرے ٹائپ میں بدلے۔ R کی ساخت یہ ہے

```ts
type StringToNumber = {
  mapFrom: string; // value of key which value is string
  mapTo: number; // will be transformed for number
}
```

### مثال:

```ts
type StringToNumber = { mapFrom: string; mapTo: number;}
MapTypes<{iWillBeANumberOneDay: string}, StringToNumber> // gives { iWillBeANumberOneDay: number; }
```

خیال رکھیں کہ صارف ٹائپ کی یونین بھی دے سکتا ہے:

```ts
type StringToNumber = { mapFrom: string; mapTo: number;}
type StringToDate = { mapFrom: string; mapTo: Date;}
MapTypes<{iWillBeNumberOrDate: string}, StringToDate | StringToNumber> // gives { iWillBeNumberOrDate: number | Date; }
```

اگر ٹائپ ہمارے نقشے میں موجود نہ ہو تو اسے ویسا ہی رہنے دیں:

```ts
type StringToNumber = { mapFrom: string; mapTo: number;}
MapTypes<{iWillBeANumberOneDay: string, iWillStayTheSame: Function}, StringToNumber> // // gives { iWillBeANumberOneDay: number, iWillStayTheSame: Function }
```

## حل

چیلنج میں آبجیکٹ ٹائپ ہیں، یعنی میپڈ ٹائپ کام آئیں گے! آبجیکٹ پر چل کر قدروں کے ٹائپ کو ایک سے دوسرے میں بدلنا ہے۔

جس ٹائپ کو بنانا ہے، اس کی خالی شکل سے شروع کرتے ہیں:

```typescript
type MapTypes<T, R> = any;
```

ٹائپ پیرامیٹر `T` میں وہ آبجیکٹ ٹائپ ہے جسے میپ کرنا ہے، اور `R` میں میپنگ ہے۔ میپنگ کے انٹرفیس کو ٹائپ پیرامیٹر `R` پر جینرک پابندی کے طور پر ڈیفائن کرتے ہیں:

```typescript
type MapTypes<T, R extends { mapFrom: unknown; mapTo: unknown }> = any;
```

میپنگ کرنے سے پہلے ایسے سادہ میپڈ ٹائپ سے شروع کرتے ہیں جو ان پٹ ٹائپ `T` کی نقل بنائے:

```typescript
type MapTypes<T, R extends { mapFrom: unknown; mapTo: unknown }> = {
  [P in keyof T]: T[P];
};
```

اب آبجیکٹ ٹائپ کی “نقل” بنانے والا ٹائپ ہونے پر ہم میپنگ شامل کرنا شروع کر سکتے ہیں۔ پہلے چیلنج کے مطابق جانچتے ہیں کہ قدر کا ٹائپ `mapFrom` کے ٹائپ سے میل کھاتا ہے یا نہیں:

```typescript
type MapTypes<T, R extends { mapFrom: unknown; mapTo: unknown }> = {
  [P in keyof T]: T[P] extends R["mapFrom"] ? never : never;
};
```

میچ ہو تو قدر کے ٹائپ کو `mapTo` کے ٹائپ سے بدلنا ہے:

```typescript
type MapTypes<T, R extends { mapFrom: unknown; mapTo: unknown }> = {
  [P in keyof T]: T[P] extends R["mapFrom"] ? R["mapTo"] : never;
};
```

ورنہ، چیلنج کے مطابق، قدر کا ٹائپ بغیر میپنگ کے لوٹانا ہے:

```typescript
type MapTypes<T, R extends { mapFrom: unknown; mapTo: unknown }> = {
  [P in keyof T]: T[P] extends R["mapFrom"] ? R["mapTo"] : T[P];
};
```

اس وقت یونین سے متعلق ایک ٹیسٹ کے سوا سب پاس ہیں۔ چیلنج میں بتایا گیا ہے کہ میپنگ کو آبجیکٹ کی یونین کی شکل میں بھی دیا جا سکتا ہے۔

اس لیے خود میپنگ پر بھی چلنا ہے۔ اس کے لیے `R['mapTo']` کو کنڈیشنل ٹائپ سے بدلنے سے شروع کر سکتے ہیں۔ TypeScript میں کنڈیشنل ٹائپ تقسیمی ہیں، یعنی وہ یونین کے ہر آئٹم پر چلتے ہیں۔ لیکن یہ صرف اس ٹائپ پر لاگو ہے جو کنڈیشنل ٹائپ کے شروع میں ہو۔ اس لیے ٹائپ پیرامیٹر `R` سے شروع کرتے ہیں اور قدر کے ٹائپ سے میچ جانچتے ہیں:

```typescript
type MapTypes<T, R extends { mapFrom: unknown; mapTo: unknown }> = {
  [P in keyof T]: T[P] extends R["mapFrom"]
    ? R extends { mapFrom: T[P] }
      ? never
      : never
    : T[P];
};
```

تقسیمی کنڈیشنل ٹائپ `R` پر چلیں گے، اور اگر کہیں قدر کے ٹائپ `T[P]` سے میچ ہو تو میپنگ لوٹاتے ہیں:

```typescript
type MapTypes<T, R extends { mapFrom: unknown; mapTo: unknown }> = {
  [P in keyof T]: T[P] extends R["mapFrom"]
    ? R extends { mapFrom: T[P] }
      ? R["mapTo"]
      : never
    : T[P];
};
```

## حوالہ جات

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Generic Constraints](https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-constraints)
- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Indexed Access Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)

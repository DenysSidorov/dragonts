---
id: 1130
title: ReplaceKeys
lang: ur
level: medium
tags: object-keys
origin: ghaiklor
---

## چیلنج

ٹائپ ReplaceKeys بنائیں جو یونین ٹائپ میں کلیدیں بدلے۔ اگر کسی ٹائپ میں وہ کلید نہ ہو تو بدلنا چھوڑ دیں۔ ٹائپ تین آرگیومنٹ لیتا ہے۔

مثال کے طور پر:

```ts
type NodeA = {
  type: "A"
  name: string
  flag: number
}

type NodeB = {
  type: "B"
  id: number
  flag: number
}

type NodeC = {
  type: "C"
  name: string
  flag: number
}

type Nodes = NodeA | NodeB | NodeC

type ReplacedNodes = ReplaceKeys<
  Nodes,
  "name" | "flag",
  { name: number; flag: string }
> // {type: 'A', name: number, flag: string} | {type: 'B', id: number, flag: string} | {type: 'C', name: number, flag: string} // would replace name from string to number, replace flag from number to string.

type ReplacedNotExistKeys = ReplaceKeys<Nodes, "name", { aa: number }> // {type: 'A', name: never, flag: number} | NodeB | {type: 'C', name: never, flag: number} // would replace name to never
```

## حل

ہمارے پاس انٹرفیس کی یونین ہے، جن پر چل کر ان کی کلیدیں بدلنی ہیں۔ یہاں تقسیمی رویہ اور میپڈ ٹائپ یقیناً مدد کریں گے۔

شروعات اس بات سے کرتا ہوں کہ TypeScript میں میپڈ ٹائپ بھی تقسیمی ہیں۔ یعنی ہم انٹرفیس کی کلیدوں پر چلنے والا میپڈ ٹائپ لکھ سکتے ہیں اور ساتھ ہی یونین پر تقسیم بھی ملے گی۔ لیکن جلدی نہ کریں، تھوڑا سمجھاتا ہوں۔

آپ جانتے ہیں کہ یونین لینے والا کنڈیشنل ٹائپ لکھنے پر وہ یونین کے عناصر پر چلتا ہے۔ پچھلے چیلنجوں میں اس سے بہت مدد ملی۔ جب بھی آپ `U extends any ? U[] : never` جیسا کچھ لکھتے ہیں تو درحقیقت درست والی شاخ میں ہر بار `U`، یونین `U` کا ایک عنصر بن جاتا ہے۔

یہی میپڈ ٹائپ پر بھی لاگو ہے۔ ہم ٹائپ پیرامیٹر کی کلیدوں پر چلنے والا میپڈ ٹائپ لکھتے ہیں، اور درحقیقت وہ پوری یونین پر نہیں، یونین کے ایک ایک عنصر پر چلتا ہے۔

تو سب سے سادہ سے شروع کرتے ہیں۔ (تقسیمی رویے کی بدولت) یونین `U` کے تمام عناصر لیتے ہیں، ہر عنصر کی کلیدوں پر چلتے ہیں اور نقل لوٹاتے ہیں۔

```typescript
type ReplaceKeys<U, T, Y> = { [P in keyof U]: U[P] };
```

اس طرح ٹائپ پیرامیٹر `U` میں جو آیا اس کی بس نقل ملی۔ اب `T` اور `Y` میں موجود کلیدیں چھاننی ہیں۔

پہلے جانچیں گے کہ موجودہ پراپرٹی بدلی جانے والی کلیدوں کی فہرست (ٹائپ پیرامیٹر `T`) میں ہے یا نہیں۔

```typescript
type ReplaceKeys<U, T, Y> = {
  [P in keyof U]: P extends T ? never : never;
};
```

اگر ہے تو ڈویلپر نے اس کلید کو بدلنے کو کہا ہے اور نیا ٹائپ دیا ہے۔ لیکن یقین نہیں کہ وہ کلید وہاں واقعی ہے۔ اس لیے جانچنا ہے کہ وہی پراپرٹی `Y` کی کلیدوں میں ہے یا نہیں۔

```typescript
type ReplaceKeys<U, T, Y> = {
  [P in keyof U]: P extends T ? (P extends keyof Y ? never : never) : never;
};
```

دونوں شرطیں درست ہوں تو ہمیں وہ کلید اور اس کا نیا ٹائپ معلوم ہے۔ اس لیے `Y` میں دیا گیا ٹائپ لوٹاتے ہیں۔

```typescript
type ReplaceKeys<U, T, Y> = {
  [P in keyof U]: P extends T ? (P extends keyof Y ? Y[P] : never) : never;
};
```

لیکن جب کلید ٹائپ پیرامیٹر `T` میں تو ہو مگر ٹائپ پیرامیٹر `Y` میں نہ ہو، تب (چیلنج کے مطابق) `never` لوٹانا ہے۔ آخری صورت وہ ہے جب کلید نہ `T` میں ہو نہ `Y` میں۔ تب بدلنا چھوڑ دیتے ہیں اور اصل انٹرفیس میں جو ٹائپ ہے وہی لیتے ہیں۔

```typescript
type ReplaceKeys<U, T, Y> = {
  [P in keyof U]: P extends T ? (P extends keyof Y ? Y[P] : never) : U[P];
};
```

تقسیمی میپڈ ٹائپ سے حل واقعی پڑھنے میں آسان ہو گیا۔ ان کے بغیر `U` پر چلنے کے لیے کنڈیشنل ٹائپ لگانے پڑتے، اور ان کی درست والی شاخ کے اندر میپڈ ٹائپ۔

## حوالہ جات

- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Indexed Access Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)

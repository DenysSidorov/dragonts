---
id: 599
title: Merge
lang: ur
level: medium
tags: object
origin: ghaiklor
---

## چیلنج

دو ٹائپ ملا کر ایک نیا ٹائپ بنائیں۔ دوسرے ٹائپ کی کلیدیں پہلے ٹائپ کی کلیدوں پر حاوی ہوتی ہیں۔

مثال کے طور پر

```ts
type foo = {
  name: string
  age: string
}
type coo = {
  age: number
  sex: string
}

type Result = Merge<foo, coo> // expected to be {name: string, age: number, sex: string}
```

## حل

یہ چیلنج مجھے [“append to object”](./medium-append-to-object.md) چیلنج کی یاد دلاتا ہے۔ وہاں ہم نے آبجیکٹ اور سٹرنگ کی تمام پراپرٹیاں جمع کرنے کے لیے یونین آپریٹر استعمال کیا تھا۔

وہی ترکیب یہاں دونوں آبجیکٹ کی پراپرٹیوں کے تمام نام جمع کرنے میں لگا سکتے ہیں۔ تب ہمارے میپڈ ٹائپ میں دونوں آبجیکٹ کی پراپرٹیاں ہوں گی:

```typescript
type Merge<F, S> = { [P in keyof F | keyof S]: never };
```

دونوں آبجیکٹ کی پراپرٹیوں کے نام ملنے پر ہم ان کی قدروں کے ٹائپ لینا شروع کر سکتے ہیں۔ ہم `S` سے شروع کرتے ہیں، کیونکہ اس کی ترجیح زیادہ ہے اور وہ `F` کی قدر کا ٹائپ بدل سکتا ہے۔ لیکن یہ بھی جانچنا ہے کہ پراپرٹی `S` میں ہے یا نہیں:

```typescript
type Merge<F, S> = {
  [P in keyof F | keyof S]: P extends keyof S ? S[P] : never;
};
```

اگر پراپرٹی `S` میں نہ ہو تو جانچتے ہیں کہ وہ `F` میں ہے یا نہیں، اور ہو تو قدر کا ٹائپ وہاں سے لیتے ہیں:

```typescript
type Merge<F, S> = {
  [P in keyof F | keyof S]: P extends keyof S
    ? S[P]
    : P extends keyof F
    ? F[P]
    : never;
};
```

اس طرح ہم دو آبجیکٹ ملا دیتے ہیں جن میں `S` کی ترجیح زیادہ ہے۔

## حوالہ جات

- [Union Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#union-types)
- [keyof and Lookup Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-2-1.html#keyof-and-lookup-types)
- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)

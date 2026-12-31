---
id: 1042
title: IsNever
lang: ur
level: medium
tags: union utils
origin: ghaiklor
---

## چیلنج

ٹائپ IsNever بنائیں جو ان پٹ ٹائپ `T` لے۔ اگر ٹائپ `never` پر پہنچے تو `true` لوٹائیں، ورنہ `false`۔

مثال کے طور پر:

```ts
type A = IsNever<never> // expected to be true
type B = IsNever<undefined> // expected to be false
type C = IsNever<null> // expected to be false
type D = IsNever<[]> // expected to be false
type E = IsNever<number> // expected to be false
```

## حل

سب سے واضح حل یہ ہے کہ کنڈیشنل ٹائپ سے جانچیں کہ ٹائپ کو `never` کو تفویض کیا جا سکتا ہے یا نہیں۔ اگر ٹائپ `T` کو `never` کو تفویض کر سکیں تو `true` لوٹاتے ہیں، ورنہ `false`۔

```typescript
type IsNever<T> = T extends never ? true : false;
```

افسوس، خود `never` والا ٹیسٹ پاس نہیں ہوتا۔ ایسا کیوں؟

جب بائیں طرف جینرک ہو اور اس کے ذریعے یونین دی جائے تو `extends` تقسیمی ہو جاتا ہے۔ `never` خالی یونین ہے، اس لیے جب `never` کو _جینرک کے ذریعے_ دیا جاتا ہے تو `extends` کے دائیں طرف کچھ تقسیم نہیں ہوتا، اور سب کچھ `never`، یعنی خالی یونین، پر پہنچتا ہے۔

اس تقسیم سے بچنے کے لیے ہم `extends` کے دونوں طرف کو مربع بریکٹ میں رکھ سکتے ہیں۔ اس طرح `extends` کے بائیں طرف خود جینرک نہیں بلکہ جینرک والا ٹپل ہوتا ہے۔

```typescript
type IsNever<T> = [T] extends [never] ? true : false;
```

اسے جگاڑ کہیں، ہیک کہیں یا اصل حل، اس سے ٹیسٹ پاس ہو جاتا ہے اور ہمیں ایسا جینرک ٹائپ ملتا ہے جو جانچتا ہے کہ ٹائپ `never` ہے یا نہیں۔

## حوالہ جات

- [never type](https://www.typescriptlang.org/docs/handbook/2/narrowing.html#the-never-type)
- [Never is the empty union](https://github.com/microsoft/TypeScript/issues/31751#issuecomment-498526919)
- [Distributive Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#distributive-conditional-types)
- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)

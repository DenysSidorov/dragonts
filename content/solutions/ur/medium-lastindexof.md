---
id: 5317
title: LastIndexOf
lang: ur
level: medium
tags: array
origin: ghaiklor
---

## چیلنج

`Array.lastIndexOf` کا ٹائپ ورژن بنائیں۔ `LastIndexOf<T, U>` ایرے `T` اور کوئی بھی `U` لیتا ہے اور ایرے `T` میں آخری `U` کا انڈیکس لوٹاتا ہے

مثال کے طور پر:

```typescript
type Res1 = LastIndexOf<[1, 2, 3, 2, 1], 2> // 3
type Res2 = LastIndexOf<[0, 0, 0], 2> // -1
```

## حل

ٹپل میں آخری انڈیکس ڈھونڈنے کے لیے ہم دائیں طرف سے تب تک چل سکتے ہیں جب تک آئٹم نہ ملے۔ ملنے پر بس اس کی جگہ لینی ہے۔ سننے میں سادہ ہے، شروع کرتے ہیں۔

ہمیشہ کی طرح، شروع کرنے کے لیے خالی ٹائپ:

```typescript
type LastIndexOf<T, U> = any;
```

اس ٹائپ میں دو ٹائپ پیرامیٹر `T` اور `U` ہیں، جہاں `T` ٹپل ہے اور `U` وہ آئٹم جسے ہم ڈھونڈ رہے ہیں۔ کنڈیشنل ٹائپ سے شروع کرتے ہیں جس میں ٹپل کے دو حصے infer کرتے ہیں: ایک آخری آئٹم (`I`) اور دوسرا باقی (`R`):

```typescript
type LastIndexOf<T, U> = T extends [...infer R, infer I] ? never : never;
```

دائیں طرف سے آئٹم ملنے پر ہم جانچ سکتے ہیں کہ وہ مطلوبہ آئٹم کے برابر ہے یا نہیں۔ اس میں بلٹ اِن ٹائپ `Equal` مدد کر سکتا ہے:

```typescript
type LastIndexOf<T, U> = T extends [...infer R, infer I]
  ? Equal<I, U> extends true
    ? never
    : never
  : never;
```

میچ ہو جائے تو کیا؟ مطلب آئٹم مل گیا، لیکن انڈیکس کیا ہے؟ میچ کا انڈیکس بائیں طرف بچے ہوئے حصے کی لمبائی کے برابر ہے، ہے نا؟ اس لیے اسی لمبائی کو انڈیکس بنا سکتے ہیں:

```typescript
type LastIndexOf<T, U> = T extends [...infer R, infer I]
  ? Equal<I, U> extends true
    ? R["length"]
    : never
  : never;
```

میچ نہ ہو تو ریکرسو طور پر انڈیکس ڈھونڈتے رہنا ہے:

```typescript
type LastIndexOf<T, U> = T extends [...infer R, infer I]
  ? Equal<I, U> extends true
    ? R["length"]
    : LastIndexOf<R, U>
  : never;
```

آخر میں، اگر میچ ملا ہی نہیں تو جواب میں `-1` لوٹاتے ہیں:

```typescript
type LastIndexOf<T, U> = T extends [...infer R, infer I]
  ? Equal<I, U> extends true
    ? R["length"]
    : LastIndexOf<R, U>
  : -1;
```

## حوالہ جات

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Indexed Access Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)

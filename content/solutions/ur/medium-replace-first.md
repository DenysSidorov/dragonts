---
id: 25170
title: Replace First
lang: ur
level: medium
tags: infer array
origin: ghaiklor
---

## چیلنج

ٹائپ ReplaceFirst<T, S, R> بنائیں جو ٹپل T میں S کی پہلی موجودگی کو R سے بدلے۔ اگر T میں ایسا S نہ ہو تو نتیجہ T ہونا چاہیے۔

## حل

دلچسپ چیلنج ہے۔ اسے قدم بہ قدم سمجھاتا ہوں۔

پہلے `T` کو بانٹ کر فہرست کا پہلا آئٹم اور باقی infer کرتے ہیں، پھر جانچتے ہیں کہ وہ اسے `extends` کرتا ہے جسے بدلنا ہے، یعنی `S` کو۔ اگر مطلوبہ عنصر فہرست کے شروع میں مل جائے تو اسے `First` کہیں گے اور `[First, ...Rest]` لوٹائیں گے۔

```typescript
type ReplaceFirst<T extends readonly unknown[], S, R> =
  T extends [infer FI, ...infer Rest] ?
     FI extends S ? [R, ...Rest] : T
```

یہ حل پہلا میچ بدل دیتا ہے، لیکن اگر عنصر بیچ میں یا آخر میں ہو تو؟ تب ہر عنصر پر ریکرسو طور پر چلنا ہو گا۔ جب عنصر شروع میں نہ ملے تو دوسری شاخ میں جا کر ریکرسو کال کریں گے اور `ReplaceFirst` کو `Rest, S, R` دیں گے، تاکہ میچ ملنے تک ہر عنصر جانچا جائے۔

```typescript
type ReplaceFirst<T extends readonly unknown[], S, R> = T extends [
  infer FI,
  ...infer Rest,
]
  ? FI extends S
    ? [R, ...Rest]
    : [FI, ...ReplaceFirst<Rest, S, R>]
  : T;
```

## حوالہ جات

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)

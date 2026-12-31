---
id: 898
title: Includes
lang: ur
level: easy
tags: array
origin: ghaiklor
---

## چیلنج

JavaScript کا `Array.includes` فنکشن ٹائپ سسٹم میں بنائیں۔ ٹائپ دو آرگیومنٹ لیتا ہے۔ نتیجہ بولین `true` یا `false` ہونا چاہیے۔

مثال کے طور پر:

```ts
type isPillarMen = Includes<['Kars', 'Esidisi', 'Wamuu', 'Santana'], 'Dio'> // expected to be `false`
```

## حل

ہم ایسا ٹائپ لکھنے سے شروع کرتے ہیں جو دو آرگیومنٹ لے: `T` (ایک ٹپل) اور `U` (جسے ہم ڈھونڈ رہے ہیں)۔

```typescript
type Includes<T, U> = never;
```

ٹپل میں کچھ ڈھونڈنے سے پہلے اسے یونین میں “بدلنا” آسان رہتا ہے۔ اس کے لیے ہم انڈیکسڈ ٹائپ استعمال کر سکتے ہیں۔ `T[number]` لکھنے پر TypeScript، `T` کے تمام عناصر کی یونین لوٹاتا ہے۔ مثلاً اگر `T = [1, 2, 3]` ہے تو `T[number]` سے `1 | 2 | 3` ملے گا۔

```typescript
type Includes<T, U> = T[number];
```

لیکن خرابی آتی ہے: “Type ‘number’ cannot be used to index type ‘T’”۔ وجہ یہ ہے کہ `T` پر کوئی پابندی نہیں۔ ہمیں TypeScript کو بتانا ہے کہ `T` ایک ایرے ہے۔

```typescript
type Includes<T extends unknown[], U> = T[number];
```

اب ہمارے پاس عناصر کی یونین ہے۔ کیسے جانچیں کہ کوئی عنصر یونین میں ہے؟ ہم `extends` سے دیکھ سکتے ہیں کہ `U`، `T[number]` میں ہے یا نہیں، اور ہو تو true لوٹا سکتے ہیں۔

```typescript
type Includes<T extends unknown[], U> = U extends T[number] ? true : false;
```

## حوالہ جات

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Generic Constraints](https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-constraints)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Index Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)

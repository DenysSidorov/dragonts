---
id: 3192
title: Reverse
lang: ur
level: medium
tags: tuple
origin: ghaiklor
---

## چیلنج

`Array.reverse` کا ٹائپ ورژن بنائیں

مثال کے طور پر:

```typescript
type a = Reverse<['a', 'b']> // ['b', 'a']
type b = Reverse<['a', 'b', 'c']> // ['c', 'b', 'a']
```

## حل

ٹپل کو الٹنا جتنا لگتا ہے اس سے آسان ہے۔ ٹپل کا آخری عنصر لے کر اسے دوسرے ٹپل میں سب سے پہلے رکھنا ہے۔ یہ عمل ریکرسو طور پر دہرانے پر آخر میں الٹا ٹپل ملتا ہے۔

ابتدائی ٹائپ سے شروع کرتے ہیں جسے بعد میں بھریں گے:

```typescript
type Reverse<T> = any;
```

جیسا پہلے کہا، ٹپل کا آخری عنصر اور باقی حصہ لینا ہے۔ اس کے لیے کنڈیشنل ٹائپ میں انفرنس لگاتے ہیں:

```typescript
type Reverse<T> = T extends [...infer H, infer T] ? never : never;
```

ٹپل کے پہلے حصے میں لگے سپریڈ پر دھیان دیں۔ اس سے ہم کہہ رہے ہیں، “TypeScript، ہمیں آخری عنصر کے بغیر پورا ٹپل دو، اور آخری عنصر کو ٹائپ پیرامیٹر `T` میں رکھو۔” آخری عنصر ملنے پر نیا ٹپل بنا کر اس میں `T` رکھ سکتے ہیں:

```typescript
type Reverse<T> = T extends [...infer H, infer T] ? [T] : never;
```

اس سے آخری عنصر پہلے آ جاتا ہے۔ لیکن یہی عمل ٹپل کے باقی عناصر پر بھی لگانا ہے۔ `Reverse` کو دوبارہ ریکرسو طور پر کال کرنے سے یہ آسانی سے ہو جاتا ہے:

```typescript
type Reverse<T> = T extends [...infer H, infer T] ? [T, Reverse<H>] : never;
```

لیکن `Reverse` کال کرنے سے ٹپل کے اندر ٹپل ملتا ہے، اور جتنی کالیں کریں اتنی گہرائی بڑھتی ہے۔ ہمیں یہ نہیں چاہیے، ہمیں سادہ ٹپل چاہیے۔ `Reverse` ٹائپ کے نتیجے پر سپریڈ آپریٹر لگا کر اسے ہموار کر سکتے ہیں:

```typescript
type Reverse<T> = T extends [...infer H, infer T] ? [T, ...Reverse<H>] : never;
```

اگر ٹائپ پیرامیٹر `T` سر اور دُم کے پیٹرن سے میل نہ کھائے تو؟ تب خالی ٹپل لوٹاتے ہیں تاکہ سپریڈ نہ ٹوٹے:

```typescript
type Reverse<T> = T extends [...infer H, infer T] ? [T, ...Reverse<H>] : [];
```

## حوالہ جات

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)

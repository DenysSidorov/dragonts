---
id: 3196
title: Flip Arguments
lang: ur
level: medium
tags: array
origin: ghaiklor
---

## چیلنج

lodash کے `_.flip` کا ٹائپ ورژن بنائیں۔

ٹائپ `FlipArguments<T>` کو فنکشن ٹائپ `T` چاہیے اور یہ نیا فنکشن ٹائپ لوٹاتا ہے جس کا ریٹرن ٹائپ T والا ہی ہے لیکن پیرامیٹر الٹی ترتیب میں ہیں۔

مثال کے طور پر:

```typescript
type Flipped = FlipArguments<(arg0: string, arg1: number, arg2: boolean) => void> 
// (arg0: boolean, arg1: number, arg2: string) => void
```

## حل

اس چیلنج کا حل بہت سیدھا ہے۔ جانچیں کہ ٹائپ `T` فنکشن ٹائپ ہے یا نہیں، اور اگر ہے تو اس کے آرگیومنٹ الٹ دیں۔

```ts
type FlipArguments<T> = T extends (...args: [...infer P]) => infer R
  ? never
  : never;
```

فنکشن کے آرگیومنٹ `P` میں اور اس کا ریٹرن ٹائپ `R` میں لینے کے بعد، آرگیومنٹ الٹ کر اوپر والے اظہار سے وہی لوٹاتے ہیں۔

```ts
type MyReverse<T extends unknown[]> = T extends [...infer F, infer S]
  ? [S, ...MyReverse<F>]
  : [];

type FlipArguments<T> = T extends (...args: [...infer P]) => infer R
  ? (...args: MyReverse<P>) => R
  : never;
```

## حوالہ جات

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)

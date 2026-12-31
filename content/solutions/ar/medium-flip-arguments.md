---
id: 3196
title: Flip Arguments
lang: ar
level: medium
tags: array
origin: ghaiklor
---

## التحدي

نفّذ نسخة الأنواع من `_.flip` في lodash.

يتطلب النوع `FlipArguments<T>` نوع دالة `T` ويعيد نوع دالة جديدًا له نوع الإرجاع نفسه في T لكن بمعاملات معكوسة.

على سبيل المثال:

```typescript
type Flipped = FlipArguments<(arg0: string, arg1: number, arg2: boolean) => void> 
// (arg0: boolean, arg1: number, arg2: string) => void
```

## الحل

حل هذا التحدي مباشر جدًا. تحقق مما إذا كان النوع `T` نوع دالة، فإن كان كذلك فاعكس وسائطها.

```ts
type FlipArguments<T> = T extends (...args: [...infer P]) => infer R
  ? never
  : never;
```

بعد التقاط وسائط الدالة في `P` ونوع إرجاعها في `R`، لنعكس وسائط الدالة ونعدها من التعبير أعلاه.

```ts
type MyReverse<T extends unknown[]> = T extends [...infer F, infer S]
  ? [S, ...MyReverse<F>]
  : [];

type FlipArguments<T> = T extends (...args: [...infer P]) => infer R
  ? (...args: MyReverse<P>) => R
  : never;
```

## المراجع

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)

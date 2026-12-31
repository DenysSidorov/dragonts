---
id: 3196
title: Flip Arguments
lang: bn
level: medium
tags: array
origin: ghaiklor
---

## চ্যালেঞ্জ

lodash-এর `_.flip`-এর টাইপ সংস্করণ তৈরি করুন।

টাইপ `FlipArguments<T>` একটি ফাংশন টাইপ `T` চায় এবং নতুন একটি ফাংশন টাইপ ফেরত দেয়, যার রিটার্ন টাইপ T-এর মতোই কিন্তু প্যারামিটারগুলো উল্টো ক্রমে।

উদাহরণস্বরূপ:

```typescript
type Flipped = FlipArguments<(arg0: string, arg1: number, arg2: boolean) => void> 
// (arg0: boolean, arg1: number, arg2: string) => void
```

## সমাধান

এই চ্যালেঞ্জের সমাধান বেশ সরাসরি। টাইপ `T` ফাংশন টাইপ কি না দেখুন, আর হলে তার আর্গুমেন্টগুলো উল্টে দিন।

```ts
type FlipArguments<T> = T extends (...args: [...infer P]) => infer R
  ? never
  : never;
```

ফাংশনের আর্গুমেন্ট `P`-তে আর রিটার্ন টাইপ `R`-এ ধরার পর আর্গুমেন্ট উল্টে ওপরের অভিব্যক্তি থেকে সেটি ফেরত দিই।

```ts
type MyReverse<T extends unknown[]> = T extends [...infer F, infer S]
  ? [S, ...MyReverse<F>]
  : [];

type FlipArguments<T> = T extends (...args: [...infer P]) => infer R
  ? (...args: MyReverse<P>) => R
  : never;
```

## তথ্যসূত্র

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)

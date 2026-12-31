---
id: 15
title: Last of Array
lang: bn
level: medium
tags: array
origin: ghaiklor
---

## চ্যালেঞ্জ

> এই চ্যালেঞ্জে TypeScript 4.0 ব্যবহারের পরামর্শ দেওয়া হচ্ছে

জেনেরিক `Last<T>` তৈরি করুন, যা অ্যারে `T` নেয় এবং তার শেষ উপাদান ফেরত দেয়।

উদাহরণস্বরূপ

```ts
type arr1 = ['a', 'b', 'c']
type arr2 = [3, 2, 1]

type tail1 = Last<arr1> // expected to be 'c'
type tail2 = Last<arr2> // expected to be 1
```

## সমাধান

অ্যারের শেষ উপাদান পেতে হলে মাথা থেকে শুরু করে শেষ উপাদান না পাওয়া পর্যন্ত সব উপাদান নিতে হয়। এটি [ভ্যারিয়াডিক টাপল টাইপ](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types) ব্যবহারের ইঙ্গিত; আমাদের অ্যারে আছে আর তার উপাদান নিয়ে কাজ করতে হবে।

ভ্যারিয়াডিক টাপল টাইপ জানলে সমাধানটি বেশ স্পষ্ট। মাথায় যা-ই থাক, শেষ উপাদানটি নিতে হবে। [কন্ডিশনাল টাইপে টাইপ ইনফারেন্স](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)-এর সঙ্গে মেলালে শেষ উপাদান infer করা সহজ:

```ts
type Last<T extends any[]> = T extends [...infer X, infer L] ? L : never;
```

## তথ্যসূত্র

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)

---
id: 16
title: Pop
lang: bn
level: medium
tags: array
origin: ghaiklor
---

## চ্যালেঞ্জ

> এই চ্যালেঞ্জে TypeScript 4.0 ব্যবহারের পরামর্শ দেওয়া হচ্ছে

জেনেরিক `Pop<T>` তৈরি করুন, যা অ্যারে `T` নেয় এবং শেষ উপাদান ছাড়া অ্যারে ফেরত দেয়।

উদাহরণস্বরূপ

```ts
type arr1 = ['a', 'b', 'c', 'd']
type arr2 = [3, 2, 1]

type re1 = Pop<arr1> // expected to be ['a', 'b', 'c']
type re2 = Pop<arr2> // expected to be [3, 2]
```

**বাড়তি**: একইভাবে `Shift`, `Push` ও `Unshift`-ও কি তৈরি করতে পারেন?

## সমাধান

অ্যারেকে দুই ভাগ করতে হবে: মাথা থেকে শেষ উপাদানের আগ পর্যন্ত সব, আর শেষ উপাদানটি। তারপর শেষ উপাদান বাদ দিয়ে অন্য অংশ ফেরত দিতে পারি।

এর জন্য [ভ্যারিয়াডিক টাপল টাইপ](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types) ব্যবহার করতে পারি। [কন্ডিশনাল টাইপে টাইপ ইনফারেন্স](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)-এর সঙ্গে মিলিয়ে দরকারি অংশগুলো infer করা যায়:

```ts
type Pop<T extends any[]> = T extends [...infer H, infer T] ? H : never;
```

`T`-কে দুই ভাগে ভাঙা যায় এমন অ্যারের টাইপে অ্যাসাইন করা গেলে শেষটি ছাড়া সব ফেরত দিই, নইলে `never`।

## তথ্যসূত্র

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)

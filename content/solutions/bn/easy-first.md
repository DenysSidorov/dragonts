---
id: 14
title: First of Array
lang: bn
level: easy
tags: array
origin: ghaiklor
---

## চ্যালেঞ্জ

একটি জেনেরিক `First<T>` তৈরি করুন, যা অ্যারে `T` নেয় এবং তার প্রথম উপাদানের টাইপ ফেরত দেয়।

উদাহরণস্বরূপ:

```ts
type arr1 = ['a', 'b', 'c']
type arr2 = [3, 2, 1]

type head1 = First<arr1> // expected to be 'a'
type head2 = First<arr2> // expected to be 3
```

## সমাধান

প্রথমেই মাথায় আসে লুকআপ টাইপ ব্যবহার করে শুধু `T[0]` লেখা:

```ts
type First<T extends any[]> = T[0];
```

কিন্তু একটি প্রান্তিক অবস্থা সামলাতে হবে। খালি অ্যারে দিলে `T[0]` কাজ করবে না, কারণ সেখানে কোনো উপাদান নেই।

তাই অ্যারের প্রথম উপাদান পড়ার আগে যাচাই করতে হবে অ্যারেটি খালি কি না। এর জন্য TypeScript-এর [কন্ডিশনাল টাইপ](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html) ব্যবহার করতে পারি।

এর ধারণাটি বেশ সরল। টাইপটিকে শর্তের টাইপে অ্যাসাইন করা গেলে সেটি “true” শাখায় যায়, নইলে “false” শাখায়।

আমরা যাচাই করব অ্যারে খালি কি না। খালি হলে কিছুই ফেরত দেব না, নইলে অ্যারের প্রথম উপাদান ফেরত দেব:

```ts
type First<T extends any[]> = T extends [] ? never : T[0];
```

## তথ্যসূত্র

- [Indexed Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)

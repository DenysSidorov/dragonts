---
id: 43
title: Exclude
lang: bn
level: easy
tags: built-in
origin: ghaiklor
---

## চ্যালেঞ্জ

বিল্ট-ইন `Exclude<T, U>` তৈরি করুন

> `T` থেকে সেসব টাইপ বাদ দিন যেগুলো `U`-তে অ্যাসাইন করা যায়

উদাহরণস্বরূপ:

```ts
type Result = MyExclude<'a' | 'b' | 'c', 'a'> // 'b' | 'c'
```

## সমাধান

এখানে যা জানা দরকার তা হলো, TypeScript-এ কন্ডিশনাল টাইপ [বণ্টনশীল (distributive)](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#distributive-conditional-types)।

অর্থাৎ আপনি যখন `T extends U` লেখেন এবং `T` একটি ইউনিয়ন, তখন TypeScript আসলে ইউনিয়ন `T` ধরে এগোয় এবং শর্তটি প্রতিটি উপাদানে প্রয়োগ করে।

তাই সমাধানটি বেশ সরল। আমরা যাচাই করি `T`-কে `U`-তে অ্যাসাইন করা যায় কি না, আর গেলে সেটি বাদ দিই:

```ts
type MyExclude<T, U> = T extends U ? never : T;
```

## তথ্যসূত্র

- [Distributive Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#distributive-conditional-types)

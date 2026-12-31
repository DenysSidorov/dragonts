---
id: 2
title: Get Return Type
lang: bn
level: medium
tags: infer built-in
origin: ghaiklor
---

## চ্যালেঞ্জ

বিল্ট-ইন জেনেরিক `ReturnType<T>` সেটি ব্যবহার না করেই তৈরি করুন।

উদাহরণস্বরূপ

```ts
const fn = (v: boolean) => {
  if (v)
    return 1
  else
    return 2
}

type a = MyReturnType<typeof fn> // should be "1 | 2"
```

## সমাধান

[কন্ডিশনাল টাইপে টাইপ ইনফারেন্স](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types) কখন ব্যবহার করবেন তার সহজ নিয়ম: যখন নিশ্চিত নন সেখানে কোন টাইপ থাকবে। এই চ্যালেঞ্জে ঠিক সেটিই। ফাংশনের রিটার্ন টাইপ জানি না, আর সেটিই বের করতে হবে।

একটি ফাংশন আছে, যা টাইপ সিস্টেমে `() => void`-এর মতো দেখতে। কিন্তু `void`-এর জায়গায় কী থাকা উচিত জানি না। তাই সেটি `infer R` দিয়ে বদলাই, এটিই সমাধানের প্রথম ধাপ:

```ts
type MyReturnType<T> = T extends () => infer R ? R : T;
```

টাইপ `T` ফাংশনে অ্যাসাইন করা গেলে তার রিটার্ন টাইপ infer করে ফেরত দিই, নইলে `T` নিজেই। বেশ সরল।

এই সমাধানের সমস্যা হলো, প্যারামিটারসহ ফাংশন দিলে সেটি আমাদের টাইপ `() => infer R`-এ অ্যাসাইন করা যায় না।

`...args: any[]` যোগ করে জানাই যে যেকোনো প্যারামিটার নিতে পারি এবং সেগুলো কী তাতে কিছু যায় আসে না:

```ts
type MyReturnType<T> = T extends (...args: any[]) => infer R ? R : T;
```

## তথ্যসূত্র

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)

---
id: 268
title: If
lang: bn
level: easy
tags: utils
origin: ghaiklor
---

## চ্যালেঞ্জ

ইউটিলিটি টাইপ `If<C, T, F>` তৈরি করুন, যা শর্ত `C`, সত্য হলে মান `T` এবং মিথ্যা হলে মান `F` নেয়। `C` হবে `true` অথবা `false`, আর `T` ও `F` যেকোনো টাইপ হতে পারে।

উদাহরণস্বরূপ:

```ts
type A = If<true, 'a', 'b'>  // expected to be 'a'
type B = If<false, 'a', 'b'> // expected to be 'b'
```

## সমাধান

TypeScript-এ কখন [কন্ডিশনাল টাইপ](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html) ব্যবহার করবেন তা নিয়ে সন্দেহ থাকলে উত্তর হলো: যখন টাইপের ওপর “if” দরকার। এখানে আমাদের ঠিক সেটিই করতে হবে।

শর্তের টাইপ `true` হলে “true” শাখা নিতে হবে, নইলে “false” শাখা:

```ts
type If<C, T, F> = C extends true ? T : F;
```

এভাবে কম্পাইল ত্রুটি পাব, কারণ আমরা `C`-কে বুলিয়ান টাইপে অ্যাসাইন করতে চাইছি অথচ এমন কোনো সীমাবদ্ধতা দিইনি। টাইপ প্যারামিটার `C`-তে `extends boolean` যোগ করে ঠিক করি:

```ts
type If<C extends boolean, T, F> = C extends true ? T : F;
```

## তথ্যসূত্র

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)

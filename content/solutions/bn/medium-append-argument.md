---
id: 191
title: Append Argument
lang: bn
level: medium
tags: arguments
origin: ghaiklor
---

## চ্যালেঞ্জ

দেওয়া ফাংশন টাইপ `Fn` ও যেকোনো টাইপ `A`-এর জন্য (এখানে “যেকোনো” মানে আমরা টাইপটি সীমিত করছি না, any টাইপের কথা বলছি না 😉) একটি জেনেরিক টাইপ তৈরি করুন, যা প্রথম আর্গুমেন্ট হিসেবে `Fn` ও দ্বিতীয় হিসেবে `A` নেবে এবং এমন ফাংশন টাইপ `G` দেবে যা `Fn`-এর মতোই, শুধু শেষে আর্গুমেন্ট `A` যোগ হয়েছে।

উদাহরণস্বরূপ,

```typescript
type Fn = (a: number, b: string) => number

type Result = AppendArgument<Fn, boolean> 
// expected be (a: number, b: string, x: boolean) => number
```

> এই প্রশ্নটি [@maciejsikora](https://github.com/maciejsikora)-এর [মূল লেখা](https://dev.to/macsikora/advanced-typescript-exercises-question-4-495c) থেকে নেওয়া

## সমাধান

মজার চ্যালেঞ্জ! এতে টাইপ ইনফারেন্স, ভ্যারিয়াডিক টাপল টাইপ, কন্ডিশনাল টাইপ, অনেক আকর্ষণীয় জিনিস আছে।

ফাংশনের প্যারামিটার ও তার রিটার্ন টাইপ infer করে শুরু করি। কন্ডিশনাল টাইপ এতে সাহায্য করবে। টাইপগুলো infer হলে আমরা নিজেদের ফাংশন সিগনেচার ফেরত দিতে পারি, যা আপাতত ইনপুটেরই কপি:

```ts
type AppendArgument<Fn, A> = Fn extends (args: infer P) => infer R
  ? (args: P) => R
  : never;
```

স্পষ্টতই এই সমাধান এখনও তৈরি নয়। কেন? কারণ আমরা যাচাই করছি `Fn`-কে একটিমাত্র প্যারামিটার `args`-সহ ফাংশনে অ্যাসাইন করা যায় কি না। এটি ঠিক নয়, একাধিক প্যারামিটার থাকতে পারে বা একটিও না থাকতে পারে।

এটি ঠিক করতে স্প্রেড প্যারামিটার ব্যবহার করতে পারি:

```ts
type AppendArgument<Fn, A> = Fn extends (...args: infer P) => infer R
  ? (args: P) => R
  : never;
```

এখন কন্ডিশনাল টাইপের শর্ত সত্য হয়, তাই “true” শাখায় যাই, যেখানে টাইপ প্যারামিটার `P` (ফাংশনের প্যারামিটার) ও টাইপ প্যারামিটার `R` (রিটার্ন টাইপ) আছে। আমাদের যা দরকার তা আছে টাইপ প্যারামিটার `P`-তে। বাকি শুধু infer করা টাইপগুলো দিয়ে নিজেদের নতুন ফাংশন সিগনেচার গড়া:

```ts
type AppendArgument<Fn, A> = Fn extends (...args: infer P) => infer R
  ? (...args: [...P]) => R
  : never;
```

এমন একটি টাইপ পেলাম যা ইনপুট ফাংশন নেয় এবং infer করা টাইপসহ নতুন ফাংশন ফেরত দেয়। এবার প্যারামিটার তালিকায় চাওয়া প্যারামিটার `A` যোগ করতে পারি:

```ts
type AppendArgument<Fn, A> = Fn extends (...args: infer P) => infer R
  ? (...args: [...P, A]) => R
  : never;
```

## তথ্যসূত্র

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
- [Rest parameters in function type](https://www.typescriptlang.org/docs/handbook/2/functions.html#rest-parameters-and-arguments)

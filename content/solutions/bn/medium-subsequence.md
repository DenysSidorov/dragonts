---
id: 8987
title: Subsequence
lang: bn
level: medium
tags: union
origin: ghaiklor
---

## চ্যালেঞ্জ

অনন্য উপাদানের একটি অ্যারে দেওয়া আছে। সম্ভাব্য সব উপধারা ফেরত দিন।

উপধারা হলো এমন ধারা, যা অ্যারে থেকে কিছু উপাদান বাদ দিয়ে (বা কিছুই না দিয়ে) এবং বাকিগুলোর ক্রম না বদলে পাওয়া যায়।

উদাহরণস্বরূপ:

```typescript
type A = Subsequence<[1, 2]> // [] | [1] | [2] | [1, 2]
```

## সমাধান

এটি সত্যিই কঠিন ছিল। সমাধানের সময় এর সঙ্গে খুব মিল আছে এমন আরেকটি চ্যালেঞ্জ মনে পড়ল: [Permutation](./medium-permutation.md)। সেখানে টাপলের টুকরো তৈরি করতে ভ্যারিয়াডিক টাপল টাইপের সঙ্গে রিকার্শন ব্যবহার করেছিলাম। তবে এই চ্যালেঞ্জেই মন দিই এবং ধাপে ধাপে সমাধান করি।

বরাবরের মতো, যে টাইপ তৈরি করতে হবে তার খালি রূপ দিয়ে শুরু করব:

```typescript
type Subsequence<T extends any[]> = any;
```

চ্যালেঞ্জটি বেশ বড় মনে হচ্ছে, তাই আমার প্রস্তাব আগে ছোট ছোট কাজে ভাগ করা। “divide and conquer” পথে টাইপ বানানো সহজ হবে।

ধরুন, এক উপাদানের একটি টাপল আছে। তার মান infer করতে কন্ডিশনাল টাইপ ব্যবহার করতে পারি:

```typescript
type Subsequence<T extends any[]> = T extends [infer I] ? never : never;
```

টাইপ প্যারামিটার `T`-তে এক উপাদানের টাপল থাকলে সেটি টাইপ প্যারামিটার `I`-তে infer হবে। এভাবে টাপল থেকে উপাদানটি পেয়ে ফেরত দিতে পারি:

```typescript
type Subsequence<T extends any[]> = T extends [infer I] ? I : never;
```

কিন্তু টাপলে কোনো উপাদান না থাকলে খালি টাপল ফেরত দিতে পারি:

```typescript
type Subsequence<T extends any[]> = T extends [infer I] ? I : [];
```

এই টাইপ দিয়ে উপাদানহীন বা এক উপাদানের টাপল সামলাতে পারি। কিন্তু ইনপুট টাপলে আরেকটি উপাদান যোগ হলে কঠিন হয়ে যায়। আমাদের কন্ডিশনাল টাইপ একাধিক উপাদান সামলাবে না, তাই টাপলের বাকি অংশ টাইপ প্যারামিটার `R`-এ infer করি:

```typescript
type Subsequence<T extends any[]> = T extends [infer I, ...infer R] ? I : [];
```

এ পর্যন্ত ইনপুট টাপলকে টাইপ প্যারামিটার `I`-তে একটি উপাদান ও টাইপ প্যারামিটার `R`-এ বাকি টাপলে ভাগ করেছি।

চ্যালেঞ্জ অনুযায়ী উপধারাগুলো টাপল হিসেবে ফেরত দিতে হবে। তাই যে টাইপ `I` ফেরত দিচ্ছি সেটিকে টাপলে মুড়ি:

```typescript
type Subsequence<T extends any[]> = T extends [infer I, ...infer R] ? [I] : [];
```

রিকার্শন ছাড়া একটিই উপধারা আছে, তবে বাকি টাপলের উপধারাও ধরতে হবে। এর জন্য একই টাইপ বাকি টাপলের ওপর, `I`-এর উপাদানটি ছাড়া, রিকার্সিভভাবে কল করি:

```typescript
type Subsequence<T extends any[]> = T extends [infer I, ...infer R]
  ? [I, ...Subsequence<R>]
  : [];
```

এবার সব সম্ভাবনা পেতে অন্য ধারাগুলো ইউনিয়ন টাইপে যোগ করতে হবে:

```typescript
type Subsequence<T extends any[]> = T extends [infer I, ...infer R]
  ? [I, ...Subsequence<R>] | Subsequence<R>
  : [];
```

আমাদের যা আছে তা ক্ষেত্র ধরে গুছিয়ে বলি:

- `T` খালি টাপল হলে কন্ডিশনাল টাইপ মিলবে না এবং খালি টাপল ফেরত আসবে।
- `T` এক উপাদানের টাপল হলে কন্ডিশনাল টাইপ মিলবে। উপাদানটি টাইপ প্যারামিটার `I`-তে infer হবে, আর `R` হবে খালি টাপল। খালি টাপল দিয়ে টাইপটি রিকার্সিভভাবে কল করলে আগের পয়েন্ট অনুযায়ী খালি টাপল ফেরত আসবে।
- `T`-তে একাধিক উপাদান থাকলে টাপলটি ছোট ছোট টাপলে ভাগ হয় এবং ওপরের দুটি মৌলিক ক্ষেত্র না আসা পর্যন্ত রিকার্সিভভাবে পাঠানো হয়। ফলাফলগুলো ইউনিয়ন টাইপে জড়ো হতে থাকে।

এভাবে টাপলের উপধারা পাওয়ার টাইপ তৈরি করলাম।

## তথ্যসূত্র

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Generic Constraints](https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-constraints)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
- [Union Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#union-types)

---
id: 5140
title: Trunc
lang: bn
level: medium
tags: template-literal
origin: ghaiklor
---

## চ্যালেঞ্জ

`Math.trunc`-এর টাইপ সংস্করণ তৈরি করুন, যা স্ট্রিং বা সংখ্যা নেয় এবং দশমিকের পরের অঙ্ক বাদ দিয়ে সংখ্যার পূর্ণাংশ ফেরত দেয়।

উদাহরণস্বরূপ:

```typescript
type A = Trunc<12.34> // 12
```

## সমাধান

সংখ্যাটি নিজেই স্ট্রিং হলে বিন্দুর আগের অংশ পাওয়া সহজ। তখন শুধু বিন্দু ধরে স্ট্রিং ভাগ করে প্রথম অংশ নিতে হয়।

TypeScript-এর টেমপ্লেট লিটারেল টাইপের কল্যাণে এটি সহজ। আগে যে প্রাথমিক টাইপ তৈরি করতে হবে তা দিয়ে শুরু করব:

```typescript
type Trunc<T> = any;
```

একটি টাইপ প্যারামিটার আছে, যা সংখ্যাটি নেবে। যেমন বলেছি, স্ট্রিং ভাগ করলে সহজেই প্রথম অংশ পাওয়া যায়, তাই সংখ্যাকে স্ট্রিংয়ে বদলাতে হবে:

```typescript
type Trunc<T> = `${T}`;
```

ত্রুটি আসে: “Type 'T' is not assignable to type 'string | number | bigint | boolean | null | undefined”। ঠিক করতে টাইপ প্যারামিটার `T`-তে জেনেরিক সীমাবদ্ধতা যোগ করব, যাতে ইনপুট কেবল সংখ্যা ও স্ট্রিং হয়:

```typescript
type Trunc<T extends number | string> = `${T}`;
```

এখন সংখ্যাটি স্ট্রিং হিসেবে আছে। এরপর কন্ডিশনাল টাইপ দিয়ে দেখতে পারি স্ট্রিংয়ে বিন্দু আছে কি না। থাকলে তার অংশগুলো infer করব:

```typescript
type Trunc<T extends number | string> = `${T}` extends `${infer R}.${infer _}`
  ? never
  : never;
```

এই যাচাই দিয়ে বিন্দু থাকা আর না থাকার ক্ষেত্র আলাদা করতে পারি।

বিন্দু থাকলে তার আগের অংশ টাইপ প্যারামিটার `R`-এ পাব, আর বিন্দুর পরের অংশ বাদ দিয়ে সেটি ফেরত দিতে পারি:

```typescript
type Trunc<T extends number | string> = `${T}` extends `${infer R}.${infer _}`
  ? R
  : never;
```

কিন্তু স্ট্রিংয়ে বিন্দু না থাকলে কী ফেরত দেব? তার মানে কাটার কিছু নেই, তাই ইনপুট টাইপ অপরিবর্তিত ফেরত দিই:

```typescript
type Trunc<T extends number | string> = `${T}` extends `${infer R}.${infer _}`
  ? R
  : `${T}`;
```

এভাবে সমাধানটি লেখার সময়কার সব টেস্ট পাস হয়!

## তথ্যসূত্র

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Generic Constraints](https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-constraints)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/2/template-literal-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)

---
id: 1097
title: IsUnion
lang: bn
level: medium
tags: union
origin: ghaiklor
---

## চ্যালেঞ্জ

টাইপ `IsUnion` তৈরি করুন, যা ইনপুট টাইপ `T` নেয় এবং জানায় `T` ইউনিয়ন টাইপে পৌঁছায় কি না।

উদাহরণস্বরূপ:

```ts
type case1 = IsUnion<string> // false
type case2 = IsUnion<string | number> // true
type case3 = IsUnion<[string | number]> // false
```

## সমাধান

এমন চ্যালেঞ্জ দেখলে আমার সব সময় হতাশ লাগে। কারণ এমন টাইপ বানানোর কোনো সাধারণ সমাধান নেই। ব্যবহার করার মতো কোনো বিল্ট-ইন টাইপও নেই।

তাই সৃজনশীল হয়ে যা আছে তা দিয়েই কাজ চালাতে হবে। আগে ভাবি ইউনিয়ন কী এবং তা কী বোঝায়।

সাধারণ টাইপ দিলে, যেমন `string`, সেটি `string` ছাড়া আর কিছু হবে না। কিন্তু ইউনিয়ন দিলে, যেমন `string | number`, আপনি `string` ও `number`-এর সম্ভাব্য মানের একটি সেট পান।

সাধারণ টাইপ বিকল্পের সেট বোঝায় না, ইউনিয়ন বোঝায়। সাধারণ টাইপ ধরে বণ্টন করে এগোনোর মানে হয় না, কিন্তু ইউনিয়নের ক্ষেত্রে হয়।

টাইপটি ইউনিয়ন কি না তা ধরার মূল পার্থক্য এটিই। `T` ইউনিয়ন না হলে তা ধরে বণ্টন করে এগোলে কিছুই বদলায় না। কিন্তু ইউনিয়ন হলে অনেক কিছু বদলায়।

TypeScript-এর চমৎকার একটি সুবিধা আছে: বণ্টনশীল কন্ডিশনাল টাইপ। আপনি যখন `T extends string ? true : false` লেখেন আর `T` একটি ইউনিয়ন, তখন শর্তটি বণ্টন করে প্রয়োগ হয়। মোটামুটি যেন ইউনিয়নের প্রতিটি উপাদানের জন্য আলাদা কন্ডিশনাল টাইপ।

```typescript
type IsString<T> = T extends string ? true : false;

// For example, we provide type T = string | number
// It is the same as this
type IsStringDistributive = string extends string
  ? true
  : false | number extends string
  ? true
  : false;
```

কোন দিকে যাচ্ছি বুঝতে পারছেন? টাইপ `T` ইউনিয়ন হলে বণ্টনশীল কন্ডিশনাল টাইপ দিয়ে ইউনিয়নটি ভেঙে ইনপুট টাইপ `T`-এর সঙ্গে তুলনা করতে পারি। দুটি একই হলে এটি ইউনিয়ন নয়। কিন্তু ইউনিয়ন হলে তারা এক হবে না, কারণ `string` টাইপ `string | number`-কে extend করে না, আর `number`-ও `string | number`-কে extend করে না।

চলুন বানানো শুরু করি! প্রথমে ইনপুট টাইপ `T`-এর একটি কপি বানাব, যাতে ইনপুট টাইপ `T` অপরিবর্তিত থাকে। পরে দুটির তুলনা করব।

```typescript
type IsUnion<T, C = T> = never;
```

কন্ডিশনাল টাইপ প্রয়োগ করলে বণ্টনশীল আচরণ পাওয়া যায়। কন্ডিশনাল টাইপের “true” শাখায় ইউনিয়নের প্রতিটি আইটেম পাব।

```typescript
type IsUnion<T, C = T> = T extends C ? never : never;
```

এবার সবচেয়ে গুরুত্বপূর্ণ অংশ: আইটেমটিকে মূল ইনপুট টাইপ `T`-এর সঙ্গে তুলনা করা। দুটি টাইপ একই হলে কোনো বণ্টন হয়নি, অর্থাৎ এটি ইউনিয়ন নয়, তাই `false`। নইলে বণ্টন হয়েছে এবং ইউনিয়নের একটি আইটেমকে পুরো ইউনিয়নের সঙ্গে তুলনা করছি, অর্থাৎ এটি ইউনিয়ন, তাই `true`।

```typescript
type IsUnion<T, C = T> = T extends C ? ([C] extends [T] ? false : true) : never;
```

হয়ে গেল! পরিষ্কার করতে দেখাই, বণ্টনশীল কন্ডিশনাল টাইপের “true” শাখায় `[C]` ও `[T]`-তে কী থাকে।

ইউনিয়ন নয় এমন কিছু দিলে, যেমন `string`, দুটিতে একই টাইপ থাকে। অর্থাৎ এটি ইউনিয়ন নয়; আমরা `false` ফেরত দিই।

```typescript
[T] = [string][C] = [string];
```

কিন্তু ইউনিয়ন দিলে, যেমন `string | number`, দুটিতে আলাদা টাইপ থাকে। আমাদের কপি `C`-তে থাকে এমন টাপল যার ভেতরে ইউনিয়ন আছে, আর `T`-তে বণ্টনশীল কন্ডিশনাল টাইপের কারণে থাকে টাপলের ইউনিয়ন, তাই এটি ইউনিয়ন।

```typescript
[T] = [string] | [number]
[C] = [string | number]
```

## তথ্যসূত্র

- [Union Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#union-types)
- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Distributive Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#distributive-conditional-types)
- [Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-1-3.html#tuple-types)

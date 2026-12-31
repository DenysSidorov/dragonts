---
id: 296
title: Permutation
lang: bn
level: medium
tags: union
origin: ghaiklor
---

## চ্যালেঞ্জ

বিন্যাসের (permutation) টাইপ তৈরি করুন, যা ইউনিয়ন টাইপকে ইউনিয়নের বিন্যাসগুলোসহ অ্যারেতে বদলায়।

```typescript
type perm = Permutation<'A' | 'B' | 'C'>; // ['A', 'B', 'C'] | ['A', 'C', 'B'] | ['B', 'A', 'C'] | ['B', 'C', 'A'] | ['C', 'A', 'B'] | ['C', 'B', 'A']
```

## সমাধান

আমার প্রিয় চ্যালেঞ্জগুলোর একটি। প্রথম দেখায় খুব জটিল মনে হয়, কিন্তু তা নয়।

সমাধান বুঝতে [“বিভক্ত করে জয় করো” (divide and conquer) অ্যালগরিদম](https://en.wikipedia.org/wiki/Divide-and-conquer_algorithm) নিয়ে বলি। পুরো কাজের সমাধান না পেলে তার একটি অংশের সমাধান খুঁজি। সব উপাদানের বিন্যাস না খুঁজে 0 বা 1টি উপাদান দিয়ে শুরু করি।

`T`-তে `never` এলে শুধু খালি অ্যারে ফেরত দিই। তার মানে উপাদান নেই, তাই বিন্যাসও নেই, অর্থাৎ খালি অ্যারে। নইলে `T`-তে একটি উপাদান আছে, আর জানা কথা, একটি উপাদানের বিন্যাস সেই উপাদানই। কন্ডিশনাল টাইপে লিখি:

```typescript
type Permutation<T> = T extends never ? [] : [T];
```

ওপরের সমাধানে একটি টেস্ট পাস হয়ে যায়, যা এক উপাদানের ইউনিয়নের সঠিক বিন্যাস যাচাই করে। ঠিক পরিকল্পনামতো।

কিন্তু দুটি উপাদানের বিন্যাস পাব কীভাবে? সেই “divide and conquer”। যেমন, `Permutation<‘A’ | ‘B’>` বের করতে হবে, তাহলে কী করব? প্রথম উপাদান `A` নিয়ে ইউনিয়নের বাকি অংশের বিন্যাস বের করতে হবে, এখানে `Permutation<‘B’>`। দ্বিতীয় উপাদান `B`-এর ক্ষেত্রেও তাই। উপাদান `B` নিয়ে `Permutation<‘A’>` বের করি। আর সেটা তো আমরা আগেই জানি!

ছবির মতো করে দেখানোর চেষ্টা করি:

```text
Permutation<‘A’ | ‘B’> -> [‘A’, ...Permutation<‘B’>] + [‘B’, ...Permutation<‘A’>] -> [‘A’, ‘B’] + [‘B’, ‘A’]
```

অর্থাৎ রিকার্শন যত গভীরেই যাক, একসময় ভিত্তি অবস্থায় থামব। ভিত্তি অবস্থা হলো একটি উপাদানের বিন্যাস বের করা, আর তার উত্তর আমাদের জানা।

এবার টাইপ সিস্টেমে এটি লিখব কীভাবে? TypeScript-এ কন্ডিশনাল টাইপ ইউনিয়নের ওপর বণ্টনশীল। আমরা যখন `T extends Some<T>` লিখি আর `T` একটি ইউনিয়ন, তখন TypeScript আসলে ইউনিয়ন `T`-এর প্রতিটি উপাদান নিয়ে শর্তটি প্রয়োগ করে। `T extends infer U ? U : never` লিখলে ইউনিয়ন ধরে এগিয়ে তার উপাদান নিতে পারি। এভাবে রিকার্সিভ কল থেকে উপাদান বাদ দেওয়া যায়।

ইউনিয়নের উপাদান আর রিকার্শন থেকে কী বাদ দেব তা জেনে “divide and conquer” তৈরি করতে পারি। `[T]`-এর ক্ষেত্রটি আমাদের অ্যালগরিদম দিয়ে বদলাই:

```typescript
type Permutation<T> = T extends never
  ? []
  : T extends infer U
  ? [U, ...Permutation<Exclude<T, U>>]
  : [];
```

সমাধানের কাছে এসে গেছি। তত্ত্বে এটি কাজ করা উচিত, কিন্তু করে না। কোথায় ভুল? বিন্যাসের বদলে `never` পাই। একটু ঘাঁটাঘাঁটির পর জানা গেল `T`-কে অ্যারেতে মুড়তে হবে:

```typescript
type Permutation<T> = [T] extends [never]
  ? []
  : T extends infer U
  ? [U, ...Permutation<Exclude<T, U>>]
  : [];
```

এবার সবচেয়ে অদ্ভুত অংশটি বাকি, আর সত্যি বলতে আমি এখনও বুঝি না সেখানে কী হয়। আমাদের ক্ষেত্রে `T extends infer U` আমার ভাবনামতো কাজ করে না। শুধু টাইপ প্যারামিটার `T`-কে আরেকটিতে কপি করে সমস্যা মিটে যাওয়ায় আমি হতভম্ব হয়ে গেলাম:

```typescript
type Permutation<T, C = T> = [T] extends [never]
  ? []
  : C extends infer U
  ? [U, ...Permutation<Exclude<T, U>>]
  : [];
```

## তথ্যসূত্র

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)

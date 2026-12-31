---
id: 25170
title: Replace First
lang: bn
level: medium
tags: infer array
origin: ghaiklor
---

## চ্যালেঞ্জ

টাইপ ReplaceFirst<T, S, R> তৈরি করুন, যা টাপল T-এ S-এর প্রথম উপস্থিতিকে R দিয়ে বদলাবে। T-এ এমন S না থাকলে ফলাফল হবে T।

## সমাধান

মজার একটি চ্যালেঞ্জ। ধাপে ধাপে ব্যাখ্যা করি।

আগে `T` ভেঙে তালিকার প্রথম আইটেম ও বাকিটা infer করি, তারপর যাচাই করি সেটি যা বদলাতে হবে তাকে, অর্থাৎ `S`-কে `extends` করে কি না। খোঁজা উপাদানটি তালিকার শুরুতে পেলে সেটির নাম হবে `First` এবং `[First, ...Rest]` ফেরত দেব।

```typescript
type ReplaceFirst<T extends readonly unknown[], S, R> =
  T extends [infer FI, ...infer Rest] ?
     FI extends S ? [R, ...Rest] : T
```

এই সমাধান প্রথম মিলটি বদলায়, কিন্তু উপাদানটি মাঝে বা শেষে থাকলে? তখন প্রতিটি উপাদান রিকার্সিভভাবে ধরতে হবে। উপাদানটি শুরুতে না পেলে অন্য শাখায় গিয়ে রিকার্সিভ কল করব এবং `ReplaceFirst`-এ `Rest, S, R` দেব, যাতে মিল না পাওয়া পর্যন্ত প্রতিটি উপাদান যাচাই হয়।

```typescript
type ReplaceFirst<T extends readonly unknown[], S, R> = T extends [
  infer FI,
  ...infer Rest,
]
  ? FI extends S
    ? [R, ...Rest]
    : [FI, ...ReplaceFirst<Rest, S, R>]
  : T;
```

## তথ্যসূত্র

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)

---
id: 27958
title: CheckRepeatedTuple
lang: bn
level: medium
tags: array
origin: ghaiklor
---

## চ্যালেঞ্জ

টাইপ `CheckRepeatedChars<T>` তৈরি করুন, যা জানায় টাইপ `T`-এ পুনরাবৃত্ত সদস্য আছে কি না

উদাহরণস্বরূপ:

```ts
type CheckRepeatedTuple<[1, 2, 3]>   // false
type CheckRepeatedTuple<[1, 2, 1]>   // true
```

## সমাধান

এই চ্যালেঞ্জের মূল ভাবনা হলো টাপলে পুনরাবৃত্ত উপাদান আছে কি না যাচাই করা। প্রতিটি উপাদান নিয়ে দেখতে হবে সেটি পুনরাবৃত্ত কি না।

এর জন্য প্রথম উপাদান infer করে দেখতে পারি সেটি টাপলের বাকি অংশে আছে কি না। অর্থাৎ প্রথম উপাদান `F` infer করে যাচাই করব সেটি ইউনিয়ন `Rest[number]`-কে extend করে কি না।

```ts
type CheckRepeatedTuple<T extends unknown[]> = T extends [
  infer F,
  ...infer Rest,
]
  ? F extends Rest[number]
    ? true
    : false
  : false;
```

প্রথম উপাদান `F` যদি `Rest[number]`-এ থাকে, তাহলে সেটি পুনরাবৃত্ত, তাই `true` ফেরত দিই। না থাকলে টাপলের বাকি অংশ `Rest` নিয়ে `CheckRepeatedTuple` আবার রিকার্সিভভাবে কল করি, যাতে দেওয়া টাপলের প্রথম উপাদান infer করার প্রক্রিয়াটি আবার চলে।

```ts
type CheckRepeatedTuple<T extends unknown[]> = T extends [
  infer F,
  ...infer Rest,
]
  ? F extends Rest[number]
    ? true
    : CheckRepeatedTuple<Rest>
  : false;
```

## তথ্যসূত্র

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)

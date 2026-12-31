---
id: 459
title: Flatten
lang: bn
level: medium
tags: array
origin: ghaiklor
---

## চ্যালেঞ্জ

এই চ্যালেঞ্জে এমন একটি টাইপ লিখতে হবে, যা অ্যারে নেয় এবং সমতল (flatten) করা অ্যারের টাইপ দেয়।

উদাহরণস্বরূপ:

```ts
type flatten = Flatten<[1, 2, [3, 4], [[[5]]]]> // [1, 2, 3, 4, 5]
```

## সমাধান

এখানে ভিত্তি অবস্থা হলো খালি অ্যারে। খালি অ্যারে পেলে খালি অ্যারেই ফেরত দিই, সেটি তো এমনিতেই সমতল। নইলে `T` নিজেই:

```typescript
type Flatten<T> = T extends [] ? [] : T;
```

কিন্তু `T` খালি অ্যারে না হলে হয় সেটি উপাদানসহ অ্যারে, নয়তো নিজেই একটি উপাদান। উপাদানসহ অ্যারে হলে কী করতে হবে? একটি আইটেম ও লেজ infer করতে হবে। আপাতত infer করা আইটেমগুলোই ফেরত দিই:

```typescript
type Flatten<T> = T extends []
  ? []
  : T extends [infer H, ...infer T]
  ? [H, T]
  : [T];
```

এর মধ্যে খেয়াল করুন সেই ক্ষেত্রটি, যেখানে এটি উপাদানসহ অ্যারে নয়। তার মানে এটি অ্যারেই নয়, তাই এটিকে উপাদান ধরে টাপলে মুড়ে ফেরত দিই।

অ্যারের মাথা ও লেজ জানার পর `Flatten` বারবার রিকার্সিভভাবে কল করে infer করা আইটেমগুলো দিতে পারি। এভাবে প্রতিটি আইটেম অ্যারে না থাকা পর্যন্ত সমতল করে শেষে আইটেমটিই `[T]` ফেরত দিই:

```typescript
type Flatten<T> = T extends []
  ? []
  : T extends [infer H, ...infer T]
  ? [...Flatten<H>, ...Flatten<T>]
  : [T];
```

## তথ্যসূত্র

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)

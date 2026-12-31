---
id: 4471
title: Zip
lang: bn
level: medium
tags: tuple
origin: ghaiklor
---

## চ্যালেঞ্জ

এই চ্যালেঞ্জে টাইপ `Zip<T, U>` তৈরি করতে হবে, T ও U হতে হবে `Tuple`

```ts
type exp = Zip<[1, 2], [true, false]> // expected to be [[1, true], [2, false]]
```

## সমাধান

প্রথমে যে প্রাথমিক টাইপ দিয়ে সমাধান তৈরি করব তা ঘোষণা করি। টাইপ প্যারামিটার `T`-তে আসে zip করার প্রথম টাপল, আর `U`-তে দ্বিতীয়টি:

```typescript
type Zip<T, U> = any;
```

কোডে যাওয়ার আগে উদাহরণ দিয়ে দেখাই এখানে zip মানে কী। যেমন, টাপল `[1, 2]` ও টাপল `[true, false]` আছে। তাদের প্রথম উপাদান দুটি একটি নতুন টাপলে মেলাতে হবে: `[1, true]`। তারপর দ্বিতীয় উপাদানের ক্ষেত্রেও তাই: `[2, false]`। শেষে এই টাপলগুলো আরেকটি টাপলে রাখতে হবে: `[[1, true], [2, false]]`। zip মানে এটিই।

দেখতেই পাচ্ছেন, টাপলের প্রথম উপাদান নিতে পারা জরুরি। ইনফারেন্স দিয়ে তা করা যায়! প্রথম টাপল `T` নিয়ে তা থেকে আইটেম (`TI`) ও লেজ (`TT`) infer করুন:

```typescript
type Zip<T, U> = T extends [infer TI, ...infer TT] ? never : never;
```

তবে আরেকটি টাপল আছে যা এখনও ধরিনি। দ্বিতীয় টাপল `U` নিয়ে একই কাজ করুন: আইটেম (`UI`) ও লেজ (`UT`) infer করুন:

```typescript
type Zip<T, U> = T extends [infer TI, ...infer TT]
  ? U extends [infer UI, ...infer UT]
    ? never
    : never
  : never;
```

দুই টাপলেই আইটেম ও লেজ থাকলে সেগুলো zip করতে পারি। এর জন্য `TI` ও `UI`-সহ টাপল ফেরত দিই:

```typescript
type Zip<T, U> = T extends [infer TI, ...infer TT]
  ? U extends [infer UI, ...infer UT]
    ? [TI, UI]
    : never
  : never;
```

সমস্যা হলো বাকি আইটেমগুলো ধরা হয় না। শুধু একটি টাপল পাই, আর কিছু নয়। এর জন্য `Zip` আবার কল করে তাতে দুটি লেজ দিতে পারি। আরও মনে রাখুন, টাপলের টাপল দরকার, তাই আরেকবার বর্গবন্ধনীতে মুড়ি:

```typescript
type Zip<T, U> = T extends [infer TI, ...infer TT]
  ? U extends [infer UI, ...infer UT]
    ? [[TI, UI], Zip<TT, UT>]
    : never
  : never;
```

লেজ শেষ না হওয়া পর্যন্ত রিকার্সিভভাবে zip করা দারুণ। তবে `Zip` টাইপ শেষে টাপলের টাপল ফেরত দেয়, যা আমাদের টাপলের টাপলের ভেতরে ঢুকে যায়, আর তা আমরা চাই না। সেটি খুলতে হবে, তাই `Zip` কল করার সময় ভ্যারিয়াডিক টাপল টাইপ দিয়ে টাপলটি খুলতে পারি:

```typescript
type Zip<T, U> = T extends [infer TI, ...infer TT]
  ? U extends [infer UI, ...infer UT]
    ? [[TI, UI], ...Zip<TT, UT>]
    : never
  : never;
```

শেষ প্রশ্ন, লেজ আর না থাকলে কী করব? `never` টাইপ ফেরত না দিয়ে শুধু খালি টাপল ফেরত দিতে পারি। তাহলে আমাদের স্প্রেড টাপলে কিছুই যোগ করবে না।

```typescript
type Zip<T, U> = T extends [infer TI, ...infer TT]
  ? U extends [infer UI, ...infer UT]
    ? [[TI, UI], ...Zip<TT, UT>]
    : []
  : [];
```

## তথ্যসূত্র

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)

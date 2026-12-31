---
id: 10
title: Tuple to Union
lang: bn
level: medium
tags: infer tuple union
origin: ghaiklor
---

## চ্যালেঞ্জ

জেনেরিক `TupleToUnion<T>` তৈরি করুন, যা টাপলের মানগুলোকে তাদের ইউনিয়নে রূপান্তর করে।

উদাহরণস্বরূপ

```ts
type Arr = ['1', '2', '3']

type Test = TupleToUnion<Arr> // expected to be '1' | '2' | '3'
```

## সমাধান

অ্যারের সব উপাদান নিয়ে ইউনিয়নে রূপান্তর করতে হবে। সৌভাগ্যবশত TypeScript-এর টাইপ সিস্টেমে এটি আগে থেকেই আছে: [লুকআপ টাইপ](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-2-1.html#keyof-and-lookup-types)।

`T`-এর সব উপাদানের ইউনিয়ন পেতে `T[number]` ব্যবহার করতে পারি:

```ts
type TupleToUnion<T> = T[number];
```

কিন্তু ত্রুটি আসবে: “Type ‘number’ cannot be used to index type ‘T’“। কারণ `T`-তে এমন সীমাবদ্ধতা নেই যা কম্পাইলারকে জানায় এটি অ্যারে এবং ইনডেক্স করা যায়। `extends unknown[]` যোগ করে ঠিক করি:

```ts
type TupleToUnion<T extends unknown[]> = T[number];
```

## তথ্যসূত্র

- [Lookup Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-2-1.html#keyof-and-lookup-types)

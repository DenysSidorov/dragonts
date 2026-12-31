---
id: 11
title: Tuple to Object
lang: bn
level: easy
tags: tuple
origin: ghaiklor
---

## চ্যালেঞ্জ

একটি অ্যারে দেওয়া আছে। সেটিকে একটি অবজেক্ট টাইপে রূপান্তর করুন। কী ও মান দুটিই দেওয়া অ্যারের মধ্যে থাকতে হবে।

উদাহরণস্বরূপ:

```ts
const tuple = ['tesla', 'model 3', 'model X', 'model Y'] as const

type result = TupleToObject<typeof tuple> // expected { 'tesla': 'tesla', 'model 3': 'model 3', 'model X': 'model X', 'model Y': 'model Y'}
```

## সমাধান

অ্যারের সব মান নিয়ে সেগুলোকে নতুন অবজেক্টের কী ও মান বানাতে হবে।

ইনডেক্সড টাইপ দিয়ে এটি সহজ। `T[number]` দিয়ে অ্যারের মান পাওয়া যায়। ম্যাপড টাইপের সাহায্যে `T[number]`-এর সেসব মান ধরে এগিয়ে এমন নতুন টাইপ ফেরত দিতে পারি যার কী ও মান হলো `T[number]`-এর টাইপ:

```ts
type TupleToObject<T extends readonly PropertyKey[]> = { [K in T[number]]: K };
```

## তথ্যসূত্র

- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Indexed Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)

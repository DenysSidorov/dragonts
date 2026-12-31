---
id: 3188
title: Tuple to Nested Object
lang: bn
level: medium
tags: array
origin: ghaiklor
---

## চ্যালেঞ্জ

কেবল স্ট্রিং টাইপ থাকা টাপল টাইপ `T` ও একটি টাইপ `U` দেওয়া আছে। রিকার্সিভভাবে একটি অবজেক্ট তৈরি করুন।

```typescript
type a = TupleToNestedObject<['a'], string> // {a: string}
type b = TupleToNestedObject<['a', 'b'], number> // {a: {b: number}}
type c = TupleToNestedObject<[], boolean> // boolean. if the tuple is empty, just return the U type
```

## সমাধান

টাপলের বিষয়বস্তু infer করে তা ধরে এগোনো দিয়ে শুরু করি।

```ts
type TupleToNestedObject<T, U> = T extends [infer F, ...infer R]
  ? never
  : never;
```

`T` খালি হলে? তখন টাইপ `U` যেমন আছে তেমন ফেরত দিই।

```ts
type TupleToNestedObject<T, U> = T extends [infer F, ...infer R] ? never : U;
```

যেহেতু `object`-এর কী কেবল `string` টাইপের হতে পারে, দেখতে হবে `F` স্ট্রিং কি না।

```ts
type TupleToNestedObject<T, U> = T extends [infer F, ...infer R]
  ? F extends string
    ? never
    : never
  : U;
```

`F`-এর টাইপ `string` হলে একটি `object` বানিয়ে বাকি টাপল ধরে রিকার্সিভভাবে এগোতে হবে। এভাবে পুরো টাপল ধরে এগিয়ে নেস্টেড অবজেক্ট গড়ি, যতক্ষণ না টাপলের শেষ ভুক্তিতে পৌঁছাই, যেখানে তার টাইপ হিসেবে শুধু `U` ফেরত দিই।

```ts
type TupleToNestedObject<T, U> = T extends [infer F, ...infer R]
  ? F extends string
    ? { [P in F]: TupleToNestedObject<R, U> }
    : never
  : U;
```

## তথ্যসূত্র

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)

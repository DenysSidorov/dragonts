---
id: 2757
title: PartialByKeys
lang: bn
level: medium
tags: object-keys union
origin: ghaiklor
---

## চ্যালেঞ্জ

জেনেরিক `PartialByKeys<T, K>` তৈরি করুন, যা দুটি টাইপ আর্গুমেন্ট `T` ও `K` নেয়।

`K` বলে দেয় `T`-এর কোন প্রপার্টিগুলো ঐচ্ছিক হবে। `K` না দিলে সাধারণ `Partial<T>`-এর মতো সব প্রপার্টি ঐচ্ছিক হবে।

উদাহরণস্বরূপ

```typescript
interface User {
  name: string
  age: number
  address: string
}

type UserPartialName = PartialByKeys<User, 'name'> // { name?:string; age:number; address:string }
```

## সমাধান

ঠিক আছে, চ্যালেঞ্জটি তিন ভাগে ভাগ করি।

- `T`-এর যেসব প্রপার্টি `K`-তে আছে সব বের করে সেগুলো ঐচ্ছিক করা।
- `T`-এর যেসব প্রপার্টি `K`-তে নেই সব বের করে যেমন আছে তেমন রাখা।
- উত্তর পেতে ওপরের দুটি টাইপ মেলানো।

ঠিক আছে, `K` বাদে `T`-এর সব প্রপার্টি বেছে নতুন টাইপ বানাব কীভাবে?

ঠিক ধরেছেন। TypeScript-এর `Omit` ইউটিলিটি টাইপ ব্যবহার করতে পারি, কিংবা নিজেদের Omit সহায়ক টাইপ বানাতে পারি।

```typescript
type MyOmit<F, S> = { [P in keyof F as P extends S ? never : P]: F[P] };
type EverythingFromTExceptK<T, K> = MyOmit<T, K>;
```

এবার `K`-এর যেসব প্রপার্টি `T`-তে আছে সব বের করে সেগুলো ঐচ্ছিক করি। এটি [ম্যাপড টাইপ](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html) দিয়ে করা যায়।

```typescript
type OptionalProperties<T, K> = {
  [P in keyof T as P extends K ? P : never]?: T[P];
};
```

চমৎকার, তাই না? এখন সমাধানের দুই অংশই আমাদের কাছে আছে, সেগুলো মেলাই।

```typescript
type PartialByKeys<T, K = keyof T> = OptionalProperties<T, K> &
  EverythingFromTExceptK<T, K>;
```

খেয়াল করুন, এতেও সমস্যা মেটে না। তৈরি হওয়া টাইপটি ভালো করে দেখলে বোঝা যায় `PartialByKeys` থেকে `{...properties} & {...some other properties}` আসে। তাই চূড়ান্ত উত্তর পেতে দুটি টাইপ একটি টাইপে মেলাতে হবে।

```typescript
type MyMerge<T> = { [P in keyof T]: T[P] };
type PartialByKeys<T, K = keyof T> = MyMerge<
  OptionalProperties<T, K> & EverythingFromTExceptK<T, K>
>;
```

## তথ্যসূত্র

- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)

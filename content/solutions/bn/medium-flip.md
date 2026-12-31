---
id: 4179
title: Flip
lang: bn
level: medium
tags: object-keys
origin: ghaiklor
---

## চ্যালেঞ্জ

`just-flip-object`-এর টাইপ তৈরি করুন। উদাহরণ:

```typescript
Flip<{ a: "x", b: "y", c: "z" }>; // {x: 'a', y: 'b', z: 'c'}
Flip<{ a: 1, b: 2, c: 3 }>; // {1: 'a', 2: 'b', 3: 'c'}
Flip<{ a: false, b: true }>; // {false: 'a', true: 'b'}
```

নেস্টেড অবজেক্ট এবং অ্যারের মতো যেসব মান অবজেক্টের কী হতে পারে না, সেগুলো সমর্থন করার দরকার নেই

## সমাধান

মৌলিক গঠন দিয়ে শুরু করে একই অবজেক্ট গড়ি, তবে মানের জায়গায় কী নিজেই ফেরত দিই।

```ts
type Flip<T> = { [P in keyof T]: P };
// {key: key, ...}
```

এবার তৈরি হওয়া টাইপের কী-গুলোকে [“as” সিনট্যাক্স](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#key-remapping-in-mapped-types) দিয়ে তাদের মান দিয়ে বদলাই:

```ts
type Flip<T> = {
  [P in keyof T as T[P] extends AllowedTypes ? T[P] : never]: P;
};
// {value: key, ...}
```

আমাদের সহায়ক টাইপ `AllowedTypes`-এ সেসব টাইপ থাকবে যেগুলো অবজেক্টের কী হতে পারে। টেস্ট দেখলে বোঝা যায় string, number ও boolean কী হতে পারে।

```ts
type AllowedTypes = string | number | boolean;
```

খেয়াল করুন, এতেও সব টেস্ট পাস হয় না। কারণ অবজেক্টের কী কেবল স্ট্রিং টাইপের হতে পারে। তাই কী-গুলো স্ট্রিংয়ে বদলাতে হবে।

```ts
type Flip<T> = {
  [P in keyof T as T[P] extends AllowedTypes ? `${T[P]}` : never]: P;
};
```

## তথ্যসূত্র

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Key remapping in mapped types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#key-remapping-in-mapped-types)
- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)

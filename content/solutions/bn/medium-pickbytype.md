---
id: 2595
title: PickByType
lang: bn
level: medium
tags: object
origin: ghaiklor
---

## চ্যালেঞ্জ

`T` থেকে সেসব প্রপার্টি বাছুন যাদের টাইপ `U`-তে অ্যাসাইন করা যায়।

উদাহরণস্বরূপ

```typescript
type OnlyBoolean = PickByType<{
  name: string
  count: number
  isReadonly: boolean
  isEnable: boolean
}, boolean> // { isReadonly: boolean; isEnable: boolean; }
```

## সমাধান

এই চ্যালেঞ্জে অবজেক্ট ধরে এগিয়ে শুধু সেই ফিল্ডগুলো রাখতে হবে যেগুলো `U`-তে অ্যাসাইন করা যায়। স্পষ্টতই ম্যাপড টাইপ দিয়ে শুরু করতে হবে।

তাহলে এমন অবজেক্ট বানিয়ে শুরু করি যা `T`-এর সব কী কপি করে:

```typescript
type PickByType<T, U> = { [P in keyof T]: T[P] };
```

প্রথমে `T`-এর সব কী নিয়ে সেগুলো ধরে এগোলাম। প্রতিবার TypeScript কী-টি টাইপ `P`-তে বসাবে। কী থাকলে লুকআপ টাইপ `T[P]` দিয়ে মানের টাইপ পাওয়া যায়।

এখন এগোনোর সময় ফিল্টার দিলে শুধু সেগুলোই পাব যেগুলো `U`-তে অ্যাসাইন করা যায়। এখানে “ফিল্টার” মানে কী রিম্যাপিং। রিম্যাপিং দিয়ে যাচাই করতে পারি কী-টি দরকারি কি না:

```typescript
type PickByType<T, U> = {
  [P in keyof T as T[P] extends U ? never : never]: T[P];
};
```

`as` শব্দটি খেয়াল করুন, এটি কী রিম্যাপিং শুরুর ইঙ্গিত। এর পরে মানের টাইপ যাচাই করার কন্ডিশনাল টাইপ লিখতে পারি। মানের টাইপ টাইপ `U`-তে অ্যাসাইন করা গেলে কী-টি অপরিবর্তিত ফেরত দেব। আর `U`-তে অ্যাসাইন করা না গেলে `never` রেখে দিই:

```typescript
type PickByType<T, U> = { [P in keyof T as T[P] extends U ? P : never]: T[P] };
```

এভাবে এমন টাইপ বানালাম যা মানের টাইপ ধরে কী বাছাই করে।

## তথ্যসূত্র

- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Key remapping via as](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html#key-remapping-via-as)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [keyof and Lookup Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-2-1.html#keyof-and-lookup-types)

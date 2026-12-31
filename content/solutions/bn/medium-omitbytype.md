---
id: 2852
title: OmitByType
lang: bn
level: medium
tags: object
origin: ghaiklor
---

## চ্যালেঞ্জ

`T` থেকে সেসব প্রপার্টি বাছুন যাদের টাইপ `U`-তে অ্যাসাইন করা যায় না।

উদাহরণস্বরূপ

```typescript
type OmitBoolean = OmitByType<{
  name: string
  count: number
  isReadonly: boolean
  isEnable: boolean
}, boolean> // { name: string; count: number }
```

## সমাধান

এই চ্যালেঞ্জের উদাহরণেই ইঙ্গিত আছে যে ম্যাপড টাইপ নিয়ে কাজ করতে হবে। এক অবজেক্ট টাইপ থেকে আরেকটি গড়তে হবে, যা প্রথমটির উপসেট।

যে টাইপ তৈরি করতে হবে তার খালি রূপ দিয়ে শুরু করব:

```typescript
type OmitByType<T, U> = any;
```

লক্ষ্য উপসেট বানানো, তাই পুরো অবজেক্টের কপি দিয়ে শুরু করি। এটি ম্যাপড টাইপের একটি ক্লাসিক প্রয়োগ:

```typescript
type OmitByType<T, U> = { [P in keyof T]: T[P] };
```

এখানে টাইপ প্যারামিটার `T`-এর সব প্রপার্টি ধরে এগিয়ে সেগুলো নতুন অবজেক্ট টাইপে বসানো হচ্ছে। এভাবে একটি কপি পাই।

এবার কিছু প্রপার্টি কোনোভাবে বাছতে হবে। এর জন্য রিম্যাপিং ব্যবহার করতে পারি। যাচাই করতে হবে মানের টাইপ দেওয়া টাইপের সঙ্গে মেলে কি না:

```typescript
type OmitByType<T, U> = {
  [P in keyof T as T[P] extends U ? never : never]: T[P];
};
```

মানের টাইপ টাইপ প্যারামিটার `U`-এর সঙ্গে মিললে `never` টাইপ ফেরত দিতে হবে। তাহলে সেই প্রপার্টি নতুন অবজেক্টে থাকবে না। কিন্তু টাইপ না মিললে প্রপার্টিটি যেমন আছে তেমন ফেরত দিতে হবে:

```typescript
type OmitByType<T, U> = { [P in keyof T as T[P] extends U ? never : P]: T[P] };
```

## তথ্যসূত্র

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Key Remapping via as](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html#key-remapping-via-as)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)

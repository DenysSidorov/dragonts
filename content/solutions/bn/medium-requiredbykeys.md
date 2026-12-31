---
id: 2759
title: RequiredByKeys
lang: bn
level: medium
tags: object-keys
origin: ghaiklor
---

## চ্যালেঞ্জ

জেনেরিক `RequiredByKeys<T,  K>` তৈরি করুন, যা দুটি টাইপ আর্গুমেন্ট `T` ও `K` নেয়।

`K` বলে দেয় `T`-এর কোন প্রপার্টিগুলো আবশ্যক হবে। `K` না দিলে সাধারণ `Required<T>`-এর মতো সব প্রপার্টি আবশ্যক হবে।

উদাহরণস্বরূপ

```typescript
interface User {
  name?: string
  age?: number
  address?: string
}

type UserRequiredName = RequiredByKeys<User, 'name'> // { name: string; age?: number; address?: string }

```

## সমাধান

চ্যালেঞ্জে বলা আছে `K`-তে থাকা সব প্রপার্টি আবশ্যক করতে হবে। তাই আগে সেই প্রপার্টিগুলো বের করি।

```ts
type RequiredProperties<T, K> = {
  [P in keyof T as P extends K ? P : never]-?: T[P];
};
```

খেয়াল করুন, ওপরে `-?` ব্যবহার করেছি। একে বলে [Mapping Modifier](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html#mapping-modifiers)। এটি TypeScript-কে জানায় যে কোনো প্রপার্টিতেই ঐচ্ছিক মডিফায়ার `?` চাই না।

এখন **আবশ্যক** প্রপার্টি হাতে আছে, এবার যেসব প্রপার্টি ছুঁতে হবে না সেগুলো বের করি। এগুলো হলো `K`-তে নেই এমন প্রপার্টি।

```ts
type MyOmit<F, S> = { [P in keyof F as P extends S ? never : P]: F[P] };

type EverythingFromTExceptK<T, K> = MyOmit<T, K>;
```

সমাধানের দুই অংশই হাতে আছে, তাই সেগুলো একটি টাইপে মেলাই।

```ts
type MyMerge<T> = { [P in keyof T]: T[P] };

type RequiredByKeys<T, K = keyof T> = MyMerge<
  RequiredProperties<T, K> & EverythingFromTExceptK<T, K>
>;
```

## তথ্যসূত্র

- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Mapping Modifier](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html#mapping-modifiers)

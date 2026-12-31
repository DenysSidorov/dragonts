---
id: 599
title: Merge
lang: bn
level: medium
tags: object
origin: ghaiklor
---

## চ্যালেঞ্জ

দুটি টাইপ মিলিয়ে একটি নতুন টাইপ তৈরি করুন। দ্বিতীয় টাইপের কী প্রথম টাইপের কী-কে প্রতিস্থাপন করে।

উদাহরণস্বরূপ

```ts
type foo = {
  name: string
  age: string
}
type coo = {
  age: number
  sex: string
}

type Result = Merge<foo, coo> // expected to be {name: string, age: number, sex: string}
```

## সমাধান

এই চ্যালেঞ্জ আমাকে [“append to object”](./medium-append-to-object.md) চ্যালেঞ্জের কথা মনে করায়। সেখানে অবজেক্ট ও স্ট্রিংয়ের সব প্রপার্টি জড়ো করতে ইউনিয়ন অপারেটর ব্যবহার করেছিলাম।

দুই অবজেক্টের সব প্রপার্টির নাম জড়ো করতেও একই কৌশল ব্যবহার করা যায়। তখন আমাদের ম্যাপড টাইপে দুই অবজেক্টের প্রপার্টিই থাকবে:

```typescript
type Merge<F, S> = { [P in keyof F | keyof S]: never };
```

দুই অবজেক্টের প্রপার্টির নাম পেয়ে গেলে তাদের মানের টাইপ নেওয়া শুরু করতে পারি। `S` দিয়ে শুরু করি, কারণ তার অগ্রাধিকার বেশি এবং সেটি `F`-এর মানের টাইপ বদলে দিতে পারে। তবে প্রপার্টিটি `S`-এ আছে কি না তাও দেখতে হবে:

```typescript
type Merge<F, S> = {
  [P in keyof F | keyof S]: P extends keyof S ? S[P] : never;
};
```

প্রপার্টিটি `S`-এ না থাকলে দেখি `F`-এ আছে কি না, আর থাকলে মানের টাইপ সেখান থেকে নিই:

```typescript
type Merge<F, S> = {
  [P in keyof F | keyof S]: P extends keyof S
    ? S[P]
    : P extends keyof F
    ? F[P]
    : never;
};
```

এভাবে দুটি অবজেক্ট মেলে, যেখানে `S`-এর অগ্রাধিকার বেশি।

## তথ্যসূত্র

- [Union Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#union-types)
- [keyof and Lookup Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-2-1.html#keyof-and-lookup-types)
- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)

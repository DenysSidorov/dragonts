---
id: 7
title: Readonly
lang: bn
level: easy
tags: built-in readonly object-keys
origin: ghaiklor
---

## চ্যালেঞ্জ

বিল্ট-ইন জেনেরিক `Readonly<T>` সেটি ব্যবহার না করেই তৈরি করুন।

এমন একটি টাইপ গঠন করে যেখানে T-এর সব প্রপার্টি readonly, অর্থাৎ গঠিত টাইপের প্রপার্টিতে আবার মান বসানো যায় না।

উদাহরণস্বরূপ:

```ts
interface Todo {
  title: string
  description: string
}

const todo: MyReadonly<Todo> = {
  title: "Hey",
  description: "foobar"
}

todo.title = "Hello" // Error: cannot reassign a readonly property
todo.description = "barFoo" // Error: cannot reassign a readonly property
```

## সমাধান

অবজেক্টের সব প্রপার্টিকে শুধু পড়ার যোগ্য (read-only) করতে হবে। তাই সব প্রপার্টি ধরে এগিয়ে সেগুলোতে একটি মডিফায়ার যোগ করতে হবে।

এখানে সাধারণ [ম্যাপড টাইপ](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html) ব্যবহার করব, জটিল কিছু নয়। টাইপের প্রতিটি প্রপার্টির জন্য তার কী নিয়ে তাতে `readonly` মডিফায়ার যোগ করি:

```ts
type MyReadonly<T> = { readonly [K in keyof T]: T[K] };
```

## তথ্যসূত্র

- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)

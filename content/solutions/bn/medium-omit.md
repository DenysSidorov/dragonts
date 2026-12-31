---
id: 3
title: Omit
lang: bn
level: medium
tags: union built-in
origin: ghaiklor
---

## চ্যালেঞ্জ

বিল্ট-ইন জেনেরিক `Omit<T, K>` সেটি ব্যবহার না করেই তৈরি করুন।

`T`-এর সব প্রপার্টি নিয়ে তারপর `K` সরিয়ে একটি টাইপ গঠন করে

উদাহরণস্বরূপ

```ts
interface Todo {
  title: string
  description: string
  completed: boolean
}

type TodoPreview = MyOmit<Todo, 'description' | 'title'>

const todo: TodoPreview = {
  completed: false,
}
```

## সমাধান

এখানে নতুন অবজেক্ট টাইপ ফেরত দিতে হবে, তবে নির্দিষ্ট কী-গুলো ছাড়া। স্পষ্টতই এটি [ম্যাপড টাইপ](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html) ব্যবহারের ইঙ্গিত। অবজেক্টের প্রতিটি প্রপার্টি ম্যাপ করে নতুন টাইপ গড়তে হবে।

মৌলিক গঠন দিয়ে শুরু করে একই অবজেক্ট গড়ি:

```ts
type MyOmit<T, K> = { [P in keyof T]: T[P] };
```

এখানে `T`-এর সব কী ধরে এগিয়ে সেগুলো টাইপ `P`-তে বসাই এবং নতুন অবজেক্ট টাইপের কী বানাই, আর মানের টাইপ হলো `T[P]`-এর টাইপ।

এভাবে সব কী ধরে এগোই, তবে যেগুলো দরকার নেই সেগুলো বাদ দিতে হবে। এর জন্য [“as” সিনট্যাক্স দিয়ে কী-এর টাইপ রিম্যাপ](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#key-remapping-in-mapped-types) করতে পারি:

```ts
type MyOmit<T, K> = { [P in keyof T as P extends K ? never : P]: T[P] };
```

`T`-এর সব প্রপার্টি ম্যাপ করি, আর প্রপার্টিটি ইউনিয়ন `K`-তে থাকলে তার কী হিসেবে “never” টাইপ ফেরত দিই, নইলে কী নিজেই। এভাবে প্রপার্টি বাছাই করে দরকারি অবজেক্ট টাইপ পাই।

## তথ্যসূত্র

- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Index Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Key remapping in mapped types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#key-remapping-in-mapped-types)

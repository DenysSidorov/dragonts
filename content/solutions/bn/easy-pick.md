---
id: 4
title: Pick
lang: bn
level: easy
tags: union built-in
origin: ghaiklor
---

## চ্যালেঞ্জ

বিল্ট-ইন জেনেরিক `Pick<T, K>` সেটি ব্যবহার না করেই তৈরি করুন।

`T` থেকে প্রপার্টির সেট `K` বেছে নিয়ে একটি টাইপ গঠন করে

উদাহরণস্বরূপ:

```ts
interface Todo {
  title: string
  description: string
  completed: boolean
}

type TodoPreview = MyPick<Todo, 'title' | 'completed'>

const todo: TodoPreview = {
    title: 'Clean room',
    completed: false,
}
```

## সমাধান

এই চ্যালেঞ্জ সমাধান করতে আমাদের লুকআপ টাইপ (Lookup Types) ও ম্যাপড টাইপ (Mapped Types) দরকার।

লুকআপ টাইপ দিয়ে এক টাইপ থেকে নাম ধরে আরেকটি টাইপ বের করা যায়। এটি কী দিয়ে অবজেক্টের মান পাওয়ার মতোই।

ম্যাপড টাইপ দিয়ে কোনো টাইপের প্রতিটি প্রপার্টিকে নতুন টাইপে রূপান্তর করা যায়।

এগুলো নিয়ে আরও পড়তে ও কী করে তা বুঝতে TypeScript-এর ওয়েবসাইট দেখুন: [লুকআপ টাইপ](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-2-1.html#keyof-and-lookup-types) এবং [ম্যাপড টাইপ](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)।

এখন আমরা জানি TypeScript-এ লুকআপ টাইপ ও ম্যাপড টাইপ আছে। তাহলে চাওয়া টাইপটি কীভাবে বানাব?

ইউনিয়ন `K` থেকে সবকিছু নিতে হবে, তা ধরে এগোতে হবে এবং শুধু সেসব কী নিয়ে গড়া নতুন টাইপ ফেরত দিতে হবে। ম্যাপড টাইপ ঠিক এটাই করে।

মানের টাইপ যেমন আছে তেমনই থাকবে। তবে সেগুলো মূল টাইপ থেকে নিতে হবে, আর সেখানেই লুকআপ টাইপ কাজে আসে:

```ts
type MyPick<T, K extends keyof T> = { [P in K]: T[P] };
```

আমরা বলছি, “`K` থেকে সবকিছু নাও, তার নাম দাও `P`, আর সেটিকে আমাদের নতুন অবজেক্টের নতুন কী বানাও, যার মানের টাইপ ইনপুট টাইপ থেকে নেওয়া।” শুরুতে এটি বোঝা কঠিন, তাই কিছু না বুঝলে তথ্যগুলো আবার পড়ুন এবং ধাপে ধাপে মাথায় সাজিয়ে নিন।

## তথ্যসূত্র

- [Lookup Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-2-1.html#keyof-and-lookup-types)
- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Indexed Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)

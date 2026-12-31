---
id: 8
title: Readonly 2
lang: bn
level: medium
tags: readonly object-keys
origin: ghaiklor
---

## চ্যালেঞ্জ

জেনেরিক `MyReadonly2<T, K>` তৈরি করুন, যা দুটি টাইপ আর্গুমেন্ট `T` ও `K` নেয়।

`K` বলে দেয় `T`-এর কোন প্রপার্টিগুলো Readonly হবে। `K` না দিলে সাধারণ `Readonly<T>`-এর মতো সব প্রপার্টি readonly হবে।

উদাহরণস্বরূপ

```ts
interface Todo {
  title: string
  description: string
  completed: boolean
}

const todo: MyReadonly2<Todo, 'title' | 'description'> = {
  title: "Hey",
  description: "foobar",
  completed: false,
}

todo.title = "Hello" // Error: cannot reassign a readonly property
todo.description = "barFoo" // Error: cannot reassign a readonly property
todo.completed = true // OK
```

## সমাধান

এটি [`Readonly<T>`](./easy-readonly.md) চ্যালেঞ্জের পরের অংশ। প্রায় সবই এক, শুধু একটি নতুন টাইপ প্যারামিটার `K` যোগ করতে হবে, যাতে ঠিক কোন প্রপার্টিগুলো read-only হবে বলা যায়।

সবচেয়ে সহজ সমাধান দিয়ে শুরু করি: `K` খালি সেট, তাই কিছুই read-only করতে হবে না। শুধু `T` ফেরত দিই:

```ts
type MyReadonly2<T, K> = T;
```

এবার `K`-তে প্রপার্টি দেওয়া হলে তা সামলাতে হবে। `&` অপারেটর দিয়ে [দুটি টাইপের ইন্টারসেকশন](https://www.typescriptlang.org/docs/handbook/2/objects.html#intersection-types) বানাতে পারি: একটি আগের `T`, আরেকটি read-only প্রপার্টিসহ টাইপ:

```ts
type MyReadonly2<T, K> = T & { readonly [P in K]: T[P] };
```

দেখতে সমাধানের মতো, কিন্তু কম্পাইল ত্রুটি আসে: “Type ‘P’ cannot be used to index type ‘T’”। কথাটি ঠিক, `K`-তে সীমাবদ্ধতা দিইনি। এটি হতে হবে “`T`-এর যেকোনো কী”:

```ts
type MyReadonly2<T, K extends keyof T> = T & { readonly [P in K]: T[P] };
```

এবার কাজ করে? না! `K` একেবারেই না দেওয়া হলে তা সামলাইনি। তখন আমাদের টাইপকে সাধারণ `Readonly<T>`-এর মতো আচরণ করতে হবে। এর জন্য টাইপ প্যারামিটার `K`-এর ডিফল্ট দিই “`T`-এর সব কী”:

```ts
type MyReadonly2<T, K extends keyof T = keyof T> = T & {
  readonly [P in K]: T[P];
};
```

ওপরের সমাধান TypeScript 4.5+-এ কাজ করে না, কারণ আগের আচরণটি TypeScript-এর একটি বাগ ছিল, যা [microsoft/TypeScript#45122](https://github.com/microsoft/TypeScript/issues/45122)-এ নথিভুক্ত হয় এবং [microsoft/TypeScript#45263](https://github.com/microsoft/TypeScript/pull/45263)-এ ঠিক করা হয়।

ইন্টারসেকশনের অর্থ “এবং”, তাই `{readonly a: string} & {a: string}` হওয়া উচিত `{a: string}`-এর সমান, অর্থাৎ প্রপার্টি `a` পড়াও যায়, লেখাও যায়। TypeScript 4.5-এর আগে আচরণটি ছিল উল্টো ও ভুল: ইন্টারসেকশনের কোনো সদস্যে প্রপার্টি `readonly` হলে চূড়ান্ত অবজেক্টেও সেটি `readonly` হতো। ঠিক এই কারণেই ওপরের সমাধান কাজ করে না।

এটি ঠিক করতে কী-গুলো বাদ দিই:

```ts
type MyReadonly2<T, K extends keyof T = keyof T> = Omit<T, K> & {
  readonly [P in K]: T[P];
};
```

## তথ্যসূত্র

- [Intersection types](https://www.typescriptlang.org/docs/handbook/2/objects.html#intersection-types)
- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Index Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
- [Using type parameters in generic constraints](https://www.typescriptlang.org/docs/handbook/2/generics.html#using-type-parameters-in-generic-constraints)

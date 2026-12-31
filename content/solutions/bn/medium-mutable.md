---
id: 2793
title: Mutable
lang: bn
level: medium
tags: readonly object-keys
origin: ghaiklor
---

## চ্যালেঞ্জ

জেনেরিক `Mutable<T>` তৈরি করুন, যা `T`-এর সব প্রপার্টিকে পরিবর্তনযোগ্য (readonly নয়) করে।

উদাহরণস্বরূপ

```typescript
interface Todo {
  readonly title: string
  readonly description: string
  readonly completed: boolean
}

type MutableTodo = Mutable<Todo> // { title: string; description: string; completed: boolean; }

```

## সমাধান

আবারও এমন চ্যালেঞ্জ যা, আমার মতে, medium বিভাগে থাকা উচিত নয়। কোনো ঝামেলা ছাড়াই সমাধান করে ফেললাম। যাক, আমরা তো সবই সমাধান করছি, তাই মাথা ঘামিয়ে লাভ কী।

আমরা জানি, অবজেক্টের প্রপার্টিতে read-only মডিফায়ারসহ একটি টাইপ আছে। কিছুদিন আগে [Readonly চ্যালেঞ্জে](./easy-readonly.md) ঠিক এই মডিফায়ারই ব্যবহার করেছি। তবে এবার আমাদের এটি টাইপ থেকে সরাতে বলা হয়েছে।

সবচেয়ে সহজ জিনিস দিয়ে শুরু করি, ম্যাপড টাইপ দিয়ে টাইপটি যেমন আছে তেমন কপি করি:

```typescript
type Mutable<T> = { [P in keyof T]: T[P] };
```

এখন এটি read-only মডিফায়ারসহ `T`-এর একটি কপি। এগুলো সরাব কীভাবে? মনে করুন, আগের চ্যালেঞ্জে এগুলো যোগ করতে ম্যাপড টাইপে শুধু `readonly` শব্দটি বসিয়েছিলাম:

```typescript
type Mutable<T> = { readonly [P in keyof T]: T[P] };
```

TypeScript নিজে থেকেই `readonly`-এর আগে `+` ধরে নেয়, অর্থাৎ আমরা প্রপার্টিতে মডিফায়ার যোগ করতে চাই। কিন্তু আমাদের দরকার সরানো, তাই এর বদলে `-` ব্যবহার করতে পারি:

```typescript
type Mutable<T> = { -readonly [P in keyof T]: T[P] };
```

এভাবে এমন একটি টাইপ বানালাম যা প্রপার্টি থেকে read-only মডিফায়ার সরিয়ে দেয়।

## তথ্যসূত্র

- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Mapping Modifiers](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html#mapping-modifiers)

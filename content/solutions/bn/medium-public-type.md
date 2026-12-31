---
id: 28333
title: PublicType
lang: bn
level: medium
tags: template-literal mapped-type
origin: ghaiklor
---

## চ্যালেঞ্জ

দেওয়া টাইপ `T` থেকে `_` দিয়ে শুরু হওয়া কী সরিয়ে দিন।

## সমাধান

এখানে নতুন অবজেক্ট টাইপ ফেরত দিতে হবে, তবে `_key`-এর মতো কী ছাড়া। এটি [ম্যাপড টাইপ](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html) ব্যবহারের ইঙ্গিত। অবজেক্টের প্রতিটি প্রপার্টি ম্যাপ করে দেখতে হবে সেটি `_key`-এর মতো কি না। হলে সেটি বাদ দিন।

মৌলিক গঠন দিয়ে শুরু করে একই অবজেক্ট গড়ি:

```ts
type PublicType<T extends object> = { [P in keyof T]: T[P] };
```

এখানে `T`-এর সব কী ধরে এগিয়ে সেগুলো টাইপ `P`-তে বসাই এবং নতুন অবজেক্ট টাইপের কী বানাই, আর মানের টাইপ হলো `T[P]`-এর টাইপ।

এভাবে সব কী ধরে এগোই, তবে যেগুলো দরকার নেই সেগুলো বাদ দিতে হবে। এর জন্য [“as” সিনট্যাক্স দিয়ে কী-এর টাইপ রিম্যাপ](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#key-remapping-in-mapped-types) করতে পারি এবং [টেমপ্লেট লিটারেল সিনট্যাক্স দিয়ে](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types) যাচাই করতে পারি কী-টি `_` দিয়ে শুরু কি না:

```ts
type PublicType<T extends object> = {
  [P in keyof T as P extends `_${any}` ? never : P]: T[P];
};
```

`T`-এর সব প্রপার্টি ম্যাপ করি, আর প্রপার্টিটি `_ + K` হলে তার কী হিসেবে `never` টাইপ ফেরত দিই, নইলে কী নিজেই। এভাবে প্রপার্টি বাছাই করে দরকারি অবজেক্ট টাইপ পাই।

## তথ্যসূত্র

- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Index Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Key remapping in mapped types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#key-remapping-in-mapped-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)

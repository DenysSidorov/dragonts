---
id: 9
title: Deep Readonly
lang: bn
level: medium
tags: readonly object-keys deep
origin: ghaiklor
---

## চ্যালেঞ্জ

জেনেরিক `DeepReadonly<T>` তৈরি করুন, যা অবজেক্টের প্রতিটি প্রপার্টিকে এবং রিকার্সিভভাবে তার ভেতরের অবজেক্টগুলোকেও readonly করে।

এই চ্যালেঞ্জে ধরে নিতে পারেন আমরা কেবল অবজেক্ট নিয়ে কাজ করছি। অ্যারে, ফাংশন, ক্লাস ইত্যাদি বিবেচনার দরকার নেই। তবু যত বেশি সম্ভব ক্ষেত্র সামলে নিজেকে চ্যালেঞ্জ করতে পারেন।

উদাহরণস্বরূপ:

```ts
type X = { 
  x: { 
    a: 1
    b: 'hi'
  }
  y: 'hey'
}

type Expected = { 
  readonly x: { 
    readonly a: 1
    readonly b: 'hi'
  }
  readonly y: 'hey' 
}

type Todo = DeepReadonly<X> // should be same as `Expected`
```

## সমাধান

এই চ্যালেঞ্জে [`Readonly<T>`](./easy-readonly.md)-এর মতোই একটি টাইপ বানাতে হবে। একমাত্র পার্থক্য হলো এটিকে রিকার্সিভ করতে হবে।

ক্লাসিক দিয়ে শুরু করে সাধারণ [`Readonly<T>`](./easy-readonly.md) টাইপ তৈরি করি:

```ts
type DeepReadonly<T> = { readonly [P in keyof T]: T[P] };
```

কিন্তু জানেনই তো, এই টাইপ সবকিছু read-only করে না, শুধু গভীরে নয় এমন ফিল্ডগুলোকে করে। কারণ `T[P]` প্রিমিটিভ না হয়ে অবজেক্ট হলে সেটি যেমন আছে তেমনই চলে যায়, তার প্রপার্টিগুলো read-only হয় না।

তাই `T[P]`-কে `DeepReadonly<T>`-এর রিকার্সিভ ব্যবহার দিয়ে বদলাতে হবে। রিকার্শনে ভিত্তি অবস্থার কথাও ভুলবেন না।

অ্যালগরিদম সহজ। `T[P]` অবজেক্ট হলে `DeepReadonly` দিয়ে আরও গভীরে যাই, নইলে `T[P]` ফেরত দিই:

```ts
type DeepReadonly<T> = {
  readonly [P in keyof T]: T[P] extends Record<string, unknown>
    ? DeepReadonly<T[P]>
    : T[P];
};
```

## তথ্যসূত্র

- [Index Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)

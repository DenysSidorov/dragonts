---
id: 1130
title: ReplaceKeys
lang: bn
level: medium
tags: object-keys
origin: ghaiklor
---

## চ্যালেঞ্জ

টাইপ ReplaceKeys তৈরি করুন, যা ইউনিয়ন টাইপের কী বদলায়। কোনো টাইপে সেই কী না থাকলে বদল বাদ দিন। টাইপটি তিনটি আর্গুমেন্ট নেয়।

উদাহরণস্বরূপ:

```ts
type NodeA = {
  type: "A"
  name: string
  flag: number
}

type NodeB = {
  type: "B"
  id: number
  flag: number
}

type NodeC = {
  type: "C"
  name: string
  flag: number
}

type Nodes = NodeA | NodeB | NodeC

type ReplacedNodes = ReplaceKeys<
  Nodes,
  "name" | "flag",
  { name: number; flag: string }
> // {type: 'A', name: number, flag: string} | {type: 'B', id: number, flag: string} | {type: 'C', name: number, flag: string} // would replace name from string to number, replace flag from number to string.

type ReplacedNotExistKeys = ReplaceKeys<Nodes, "name", { aa: number }> // {type: 'A', name: never, flag: number} | NodeB | {type: 'C', name: never, flag: number} // would replace name to never
```

## সমাধান

ইন্টারফেসের একটি ইউনিয়ন আছে, যেগুলো ধরে এগিয়ে তাদের কী বদলাতে হবে। বণ্টনশীলতা ও ম্যাপড টাইপ এখানে নিশ্চয়ই কাজে আসবে।

প্রথমে বলি, TypeScript-এ ম্যাপড টাইপও বণ্টনশীল। অর্থাৎ ইন্টারফেসের কী ধরে এগোনো ম্যাপড টাইপ লেখা শুরু করলে একই সঙ্গে ইউনিয়নের ওপর বণ্টনও পাওয়া যায়। তবে তাড়াহুড়ো না করে একটু ব্যাখ্যা করি।

আপনি জানেন, ইউনিয়ন নেওয়া কন্ডিশনাল টাইপ লিখলে সেটি ইউনিয়নের উপাদান ধরে এগোয়। আগের চ্যালেঞ্জগুলোতে এটি অনেক কাজে লেগেছে। যখনই `U extends any ? U[] : never`-এর মতো কিছু লেখেন, আসলে সত্য শাখায় প্রতিবার `U` হয় ইউনিয়ন `U`-এর একটি উপাদান।

ম্যাপড টাইপেও একই কথা। টাইপ প্যারামিটারের কী ধরে এগোনো ম্যাপড টাইপ লিখি, আর আসলে সেটি পুরো ইউনিয়ন নয়, ইউনিয়নের একেকটি উপাদান ধরে এগোয়।

তাহলে সবচেয়ে সহজটি দিয়ে শুরু করি। (বণ্টনশীলতার কল্যাণে) ইউনিয়ন `U`-এর সব উপাদান নিই, প্রতিটির কী ধরে এগিয়ে একটি কপি ফেরত দিই।

```typescript
type ReplaceKeys<U, T, Y> = { [P in keyof U]: U[P] };
```

এভাবে টাইপ প্যারামিটার `U`-তে যা এসেছে তারই কপি পেলাম। এবার `T` ও `Y`-তে থাকা কী-গুলো বাছতে হবে।

প্রথমে দেখব বর্তমান প্রপার্টিটি বদলানোর কী-এর তালিকায় (টাইপ প্যারামিটার `T`) আছে কি না।

```typescript
type ReplaceKeys<U, T, Y> = {
  [P in keyof U]: P extends T ? never : never;
};
```

থাকলে ডেভেলপার কী-টি বদলাতে বলেছেন এবং নতুন টাইপ দিয়েছেন। তবে কী-টি সত্যিই সেখানে আছে কি না নিশ্চিত নই। তাই দেখতে হবে একই প্রপার্টি `Y`-এর কী-গুলোর মধ্যে আছে কি না।

```typescript
type ReplaceKeys<U, T, Y> = {
  [P in keyof U]: P extends T ? (P extends keyof Y ? never : never) : never;
};
```

দুটি শর্তই সত্য হলে কী ও তার নতুন টাইপ আমাদের জানা। তাই `Y`-তে দেওয়া টাইপটি ফেরত দিই।

```typescript
type ReplaceKeys<U, T, Y> = {
  [P in keyof U]: P extends T ? (P extends keyof Y ? Y[P] : never) : never;
};
```

তবে কী-টি টাইপ প্যারামিটার `T`-তে থাকলেও টাইপ প্যারামিটার `Y`-তে না থাকলে (চ্যালেঞ্জ অনুযায়ী) `never` ফেরত দিতে হবে। শেষ ক্ষেত্রটি হলো কী-টি `T`-তেও নেই, `Y`-তেও নেই। তখন বদল বাদ দিয়ে মূল ইন্টারফেসে যে টাইপ আছে তাই নিই।

```typescript
type ReplaceKeys<U, T, Y> = {
  [P in keyof U]: P extends T ? (P extends keyof Y ? Y[P] : never) : U[P];
};
```

বণ্টনশীল ম্যাপড টাইপ ব্যবহার করায় সমাধানটি সত্যিই অনেক সহজপাঠ্য হয়েছে। এটি না হলে `U` ধরে এগোতে কন্ডিশনাল টাইপ লাগত, আর তার সত্য শাখার ভেতরে ম্যাপড টাইপ।

## তথ্যসূত্র

- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Indexed Access Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)

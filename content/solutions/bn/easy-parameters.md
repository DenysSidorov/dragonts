---
id: 3312
title: Parameters
lang: bn
level: easy
tags: infer tuple built-in
origin: ghaiklor
---

## চ্যালেঞ্জ

বিল্ট-ইন জেনেরিক Parameters<T> সেটি ব্যবহার না করেই তৈরি করুন।

উদাহরণস্বরূপ:

```ts
const foo = (arg1: string, arg2: number): void => {}

type FunctionParamsType = MyParameters<typeof foo> // [arg1: string, arg2: number]
```

## সমাধান

এই চ্যালেঞ্জে ফাংশনের তথ্যের একটি অংশ বের করতে হবে, আরও নির্দিষ্টভাবে বললে ফাংশনের প্যারামিটার। এমন টাইপ দিয়ে শুরু করি যা জেনেরিক টাইপ `T` নেয়, যেখান থেকে আমরা প্যারামিটার পাব:

```typescript
type MyParameters<T> = any;
```

এখন “যে টাইপ এখনও জানি না তা পাওয়ার” সঠিক উপায় কী? ইনফারেন্স! তবে তার আগে ফাংশনের সঙ্গে মেলানোর একটি সরল কন্ডিশনাল টাইপ দিয়ে শুরু করি:

```typescript
type MyParameters<T> = T extends (...args: any[]) => any ? never : never;
```

এখানে আমরা যাচাই করি টাইপ `T` যেকোনো আর্গুমেন্ট ও যেকোনো রিটার্ন টাইপের ফাংশনের সঙ্গে মেলে কি না। এবার প্যারামিটার তালিকার `any[]`-এর জায়গায় ইনফারেন্স বসাতে পারি:

```typescript
type MyParameters<T> = T extends (...args: infer P) => any ? never : never;
```

এভাবে TypeScript কম্পাইলার ফাংশনের প্যারামিটার তালিকা infer করে টাইপ `P`-তে বসাবে। বাকি শুধু শাখা থেকে টাইপটি ফেরত দেওয়া:

```typescript
type MyParameters<T> = T extends (...args: infer P) => any ? P : never;
```

## তথ্যসূত্র

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)

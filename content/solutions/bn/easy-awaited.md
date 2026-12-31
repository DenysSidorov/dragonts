---
id: 189
title: Awaited
lang: bn
level: easy
tags: promise
origin: ghaiklor
---

## চ্যালেঞ্জ

Promise-এর মতো কোনো মোড়ানো (wrapped) টাইপ থাকলে তার ভেতরের টাইপ কীভাবে পাব?

উদাহরণস্বরূপ: আমাদের কাছে `Promise<ExampleType>` থাকলে ExampleType কীভাবে পাব?

```ts
type ExampleType = Promise<string>

type Result = MyAwaited<ExampleType> // string
```

> এই প্রশ্নটি [@maciejsikora](https://github.com/maciejsikora)-এর [মূল লেখা](https://dev.to/macsikora/advanced-typescript-exercises-question-1-45k4) থেকে নেওয়া

## সমাধান

বেশ মজার একটি চ্যালেঞ্জ, যার জন্য TypeScript-এর এমন একটি সুবিধা জানা দরকার যেটিকে, আমার মতে, যথেষ্ট গুরুত্ব দেওয়া হয় না।

তবে কী বলতে চাইছি তা দেখানোর আগে চ্যালেঞ্জটি বুঝে নিই। লেখক আমাদের টাইপটি আনর‍্যাপ করতে বলছেন। আনর‍্যাপ কী? কোনো টাইপের ভেতরের টাইপ বের করে আনা।

একটি উদাহরণ দিয়ে দেখাই। আপনার কাছে `Promise<string>` টাইপ থাকলে `Promise` আনর‍্যাপ করলে `string` টাইপ পাওয়া যাবে। আমরা বাইরের টাইপ থেকে ভেতরের টাইপ পেলাম।

খেয়াল করুন, টাইপটি রিকার্সিভভাবেও আনর‍্যাপ করতে হবে। যেমন, টাইপটি `Promise<Promise<string>>` হলে `string` টাইপ ফেরত দিতে হবে।

এবার চ্যালেঞ্জে আসি। সবচেয়ে সহজ ক্ষেত্র দিয়ে শুরু করব। আমাদের `Awaited` টাইপ `Promise<string>` পেলে `string` ফেরত দিতে হবে, নইলে `T`-ই ফেরত দিতে হবে, কারণ সেটি প্রমিস নয়:

```ts
type Awaited<T> = T extends Promise<string> ? string : T;
```

কিন্তু একটি সমস্যা আছে। এভাবে আমরা `Promise`-এ শুধু স্ট্রিং সামলাতে পারি, অথচ যেকোনো ক্ষেত্র সামলাতে হবে। তাহলে কীভাবে করব? `Promise`-এর ভেতরে কী আছে তা না জানলে তার টাইপ কীভাবে পাব?

এর জন্য TypeScript-এ কন্ডিশনাল টাইপে টাইপ ইনফারেন্স আছে! আপনি কম্পাইলারকে বলতে পারেন, “শোনো, টাইপটি কী তা জানতে পারলে আমার টাইপ প্যারামিটারে সেটি বসিয়ে দিও।” [কন্ডিশনাল টাইপে টাইপ ইনফারেন্স নিয়ে এখানে](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-2-8.html#type-inference-in-conditional-types) আরও পড়তে পারেন।

টাইপ ইনফারেন্স জানার পর আমরা সমাধানটি বদলাতে পারি। কন্ডিশনাল টাইপে `Promise<string>` যাচাই না করে আমরা `string`-এর জায়গায় `infer R` বসাই, কারণ সেখানে কী থাকবে তা আমরা জানি না। শুধু জানি এটি `Promise<T>`, যার ভেতরে কোনো একটি টাইপ আছে।

TypeScript `Promise`-এর ভেতরের টাইপ বের করলেই সেটি আমাদের টাইপ প্যারামিটার `R`-এ বসায় এবং “true” শাখায় তা পাওয়া যায়। ঠিক সেখানেই আমরা সেটি ফেরত দিই:

```ts
type Awaited<T> = T extends Promise<infer R> ? R : T;
```

প্রায় হয়ে গেছে, কিন্তু `Promise<Promise<string>>` টাইপ থেকে আমরা `Promise<string>` টাইপ পাই। তাই একই প্রক্রিয়া রিকার্সিভভাবে আবার করতে হবে, যা `Awaited` টাইপ নিজেকে দিয়েই করা যায়:

```ts
type Awaited<T> = T extends Promise<infer R> ? Awaited<R> : T;
```

## তথ্যসূত্র

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type Inference in Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)

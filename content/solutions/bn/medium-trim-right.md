---
id: 4803
title: Trim Right
lang: bn
level: medium
tags: template-literal
origin: ghaiklor
---

## চ্যালেঞ্জ

`TrimRight<T>` তৈরি করুন, যা একটি নির্দিষ্ট স্ট্রিং টাইপ নেয় এবং শেষের ফাঁকা জায়গা সরিয়ে নতুন স্ট্রিং ফেরত দেয়।

উদাহরণস্বরূপ:

```ts
type Trimmed = TrimRight<'   Hello World    '> // expected to be '   Hello World'
```

## সমাধান

এই চ্যালেঞ্জটি আসলে [Trim](./medium-trim.md) ও [Trim Left](./medium-trimleft.md)-এর মতোই। তবে এবার ডান দিকের ফাঁকা জায়গা সরাতে হবে।

বরাবরের মতো, যে টাইপ তৈরি করতে হবে তার খালি রূপ দিয়ে শুরু করি:

```typescript
type TrimRight<S extends string> = any;
```

এবার স্ট্রিং ফাঁকা জায়গায় শেষ হয় কি না কীভাবে যাচাই করব? কন্ডিশনাল টাইপে ইনপুট স্ট্রিং লিটারেল টাইপ নিয়ে তার শেষে একটি স্পেস যোগ করতে পারি:

```typescript
type TrimRight<S extends string> = S extends `${infer T} ` ? never : never;
```

সেখানে `infer T` অংশটি খেয়াল করুন। স্ট্রিং সত্যিই স্পেসে শেষ হলে স্পেস ছাড়া অংশটি নিতে হবে। তাই স্ট্রিংয়ের সেই অংশ টাইপ প্যারামিটার `T`-তে infer করি।

ডান দিকের স্পেস ছাড়া স্ট্রিংয়ের অংশ পেলে সেটি ফেরত দিতে পারি:

```typescript
type TrimRight<S extends string> = S extends `${infer T} ` ? T : never;
```

তবে এতে কেবল একটি স্পেসের সমস্যা মেটে। আরও স্পেস থাকলে? সেগুলোর জন্য একটিও না থাকা পর্যন্ত সরাতে থাকতে হবে। একই টাইপ রিকার্সিভভাবে কল করলে সহজেই হয়:

```typescript
type TrimRight<S extends string> = S extends `${infer T} `
  ? TrimRight<T>
  : never;
```

এখন টাইপটি কোনো স্পেস না থাকা পর্যন্ত একটি একটি করে রিকার্সিভভাবে স্পেস সরাবে। তখন কন্ডিশনাল টাইপ মিলবে না এবং মিথ্যা শাখায় যাবে। এই ধাপে যেহেতু স্পেস নেই, সেখানে ইনপুট স্ট্রিং অপরিবর্তিত ফেরত দিতে পারি:

```typescript
type TrimRight<S extends string> = S extends `${infer T} ` ? TrimRight<T> : S;
```

ভেবেছিলাম এটিই সমাধান। কিন্তু কিছু টেস্ট ব্যর্থ। কারণ ট্যাব ও নতুন লাইনের অক্ষর সামলাই না। তাই সেগুলো `Whitespace` নামের আলাদা টাইপে রাখি, যেখানে সামলানোর অক্ষরগুলোর তালিকা করি:

```typescript
type Whitespace = " " | "\n" | "\t";
```

এবার সরাসরি লেখা অক্ষরের জায়গায় শুধু এই টাইপটি বসান:

```typescript
type TrimRight<S extends string> = S extends `${infer T}${Whitespace}`
  ? TrimRight<T>
  : S;
```

দুটি টাইপসহ পুরো সমাধান:

```typescript
type Whitespace = " " | "\n" | "\t";
type TrimRight<S extends string> = S extends `${infer T}${Whitespace}`
  ? TrimRight<T>
  : S;
```

## তথ্যসূত্র

- [Union Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#union-types)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive conditional types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)

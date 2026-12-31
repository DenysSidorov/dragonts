---
id: 529
title: Absolute
lang: bn
level: medium
tags: math template-literal
origin: ghaiklor
---

## চ্যালেঞ্জ

টাইপ `Absolute` তৈরি করুন, যা string, number বা bigint নেয়। ফলাফল হবে ধনাত্মক সংখ্যার স্ট্রিং

উদাহরণস্বরূপ

```ts
type Test = -100
type Result = Absolute<Test> // expected to be "100"
```

## সমাধান

সংখ্যার পরম মান পাওয়ার সবচেয়ে সহজ উপায় হলো সেটিকে স্ট্রিংয়ে বদলে “-” চিহ্ন সরিয়ে দেওয়া। মজা করছি না, সত্যিই, শুধু “-” চিহ্নটি সরিয়ে দিন।

এর জন্য যাচাই করতে পারি টাইপটির টেমপ্লেট লিটারেলে “-” চিহ্ন আছে কি না। থাকলে “-” চিহ্ন ছাড়া অংশটি infer করি, নইলে টাইপটিই ফেরত দিই:

```typescript
type Absolute<T extends number | string | bigint> = T extends `-${infer N}`
  ? N
  : T;
```

যেমন, টাইপ `T = “-50”` দিলে সেটি `“-<N>”`-এর সঙ্গে মিলবে, যেখানে `N` হবে শুধু “50”। এভাবেই এটি কাজ করে।

দেখা যাচ্ছে কিছু টেস্ট এখনও ব্যর্থ। কারণ আমরা সব সময় স্ট্রিং ফেরত দিই না। ধনাত্মক সংখ্যা দিলে তা লিটারেল টাইপের সঙ্গে মেলে না এবং সংখ্যাই ফেরত আসে, অথচ স্ট্রিং ফেরত দেওয়া দরকার।

আমাদের `T`-কে টেমপ্লেট লিটারেল টাইপে মুড়ে এটি ঠিক করি:

```typescript
type Absolute<T extends number | string | bigint> = T extends `-${infer N}`
  ? N
  : `${T}`;
```

তবু কিছু টেস্ট ব্যর্থ হচ্ছে। `T` ঋণাত্মক সংখ্যা হলে আমরা তা সামলাই না। সংখ্যা শর্তের টেমপ্লেট লিটারেল টাইপের সঙ্গে মেলে না, তাই ঋণাত্মক সংখ্যা স্ট্রিং হিসেবে ফেরত আসে। এটি এড়াতে সংখ্যাকে স্ট্রিংয়ে বদলাতে পারি:

```typescript
type Absolute<T extends number | string | bigint> = `${T}` extends `-${infer N}`
  ? N
  : `${T}`;
```

ফলে এমন একটি টাইপ পেলাম যা যেকোনো `number`, `string` বা `bigint` নিয়ে সেটিকে স্ট্রিংয়ে বদলায়। তারপর “-” চিহ্ন ছাড়া সংখ্যাটি infer করে ফেরত দেয়, অথবা স্ট্রিংটি অপরিবর্তিত ফেরত দেয়।

## তথ্যসূত্র

- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)

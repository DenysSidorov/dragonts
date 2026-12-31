---
id: 1978
title: Percentage Parser
lang: bn
level: medium
tags: parser
origin: ghaiklor
---

## চ্যালেঞ্জ

PercentageParser<T extends string> তৈরি করুন। T-কে রেগুলার এক্সপ্রেশন `/^(\+|\-)?(\d*)?(\%)?$/`-এর সঙ্গে মিলিয়ে তিনটি মিল বের করুন।

কাঠামোটি হবে: [`প্লাস বা মাইনাস`, `সংখ্যা`, `একক`]। কিছু না মিললে ডিফল্ট হলো খালি স্ট্রিং।

উদাহরণস্বরূপ:

```ts
type PString1 = ""
type PString2 = "+85%"
type PString3 = "-85%"
type PString4 = "85%"
type PString5 = "85"

type R1 = PercentageParser<PString1> // expected ['', '', '']
type R2 = PercentageParser<PString2> // expected ["+", "85", "%"]
type R3 = PercentageParser<PString3> // expected ["-", "85", "%"]
type R4 = PercentageParser<PString4> // expected ["", "85", "%"]
type R5 = PercentageParser<PString5> // expected ["", "85", ""]
```

## সমাধান

কিছু পার্স করা সত্যিই মজার কাজ (অন্তত আমার কাছে)। তবে এখানে খুব বেশি কিছু করার নেই, কারণ আমাদের হাতে শুধু টাইপ সিস্টেম। যুগ যুগ মনে রাখার মতো সমাধান হবে না, তবে মোটামুটি ভালোই হবে।

স্ট্রিং থেকে তিনটি জিনিস পার্স করতে হবে: চিহ্ন, সংখ্যা ও শতাংশ চিহ্ন। সমাধান সহজ রাখতে কাজটি তিনটি আলাদা টাইপে ভাগ করি। প্রথম টাইপ স্ট্রিং থেকে চিহ্ন বের করবে, দ্বিতীয়টি সংখ্যা ফেরত দেবে, তৃতীয়টি শতাংশ চিহ্ন।

প্রথমে চিহ্ন দিয়ে শুরু করি। যাচাই করতে হবে স্ট্রিংয়ের প্রথম অক্ষর প্লাস না মাইনাস। এর জন্য প্রথম অক্ষর infer করতে হবে:

```typescript
type ParseSign<T extends string> = T extends `${infer S}${any}` ? never : never;
```

টাইপ প্যারামিটার `S`-এ প্রথম অক্ষর থাকলে যাচাই করতে পারি সেটি প্লাস না মাইনাস। হলে `S`, অর্থাৎ এইমাত্র infer করা চিহ্ন ফেরত দিই। বাকি সব ক্ষেত্রে খালি স্ট্রিং, অর্থাৎ প্লাস বা মাইনাস কিছুই নেই:

```typescript
type ParseSign<T extends string> = T extends `${infer S}${any}`
  ? S extends "+" | "-"
    ? S
    : ""
  : "";
```

এভাবে এমন টাইপ পেলাম যা স্ট্রিংয়ে চিহ্ন থাকলে সেটি ফেরত দেয়। এবার শতাংশ চিহ্নের জন্যও একই কাজ করতে পারি।

যাচাই করি আসা স্ট্রিংয়ের শেষে শতাংশ চিহ্ন আছে কি না:

```typescript
type ParsePercent<T extends string> = T extends `${any}%` ? never : never;
```

শতাংশ চিহ্ন থাকলে... শতাংশ চিহ্ন ফেরত দিই, নইলে খালি স্ট্রিং। ব্যস, এটুকুই।

```typescript
type ParsePercent<T extends string> = T extends `${any}%` ? "%" : "";
```

চিহ্ন বের করার দুটি পার্সার হলে সংখ্যা নিয়ে ভাবতে পারি। চিহ্নগুলোর মাঝে থাকা স্ট্রিংয়ের অংশটি infer করতে হবে। সমস্যা হলো, চিহ্নগুলো ঐচ্ছিক।

ঐচ্ছিক অক্ষরের জন্য আগে করা একই যাচাই আবার করতে হবে। কেন? কারণ চিহ্ন না সরালে সেগুলো সংখ্যার মধ্যে চলে আসবে। আমরা তা চাই না। চিহ্ন থাকলে সরাতে হবে, না থাকলে নয়।

তবে আমরা ভাগ্যবান, আগের পার্সারে কাজটি করাই আছে। শুধু সেগুলো মিলিয়ে সংখ্যাটি infer করতে হবে:

```typescript
type ParseNumber<T extends string> =
  T extends `${ParseSign<T>}${infer N}${ParsePercent<T>}` ? never : never;
```

দেখছেন কী হচ্ছে? প্রথমে চিহ্ন পার্স করি, আর থাকলে একটি চিহ্ন অক্ষর পাই যা টেমপ্লেট লিটারেল টাইপের অংশ হয়ে যায়। তাই infer হওয়া অংশে চিহ্ন থাকে না। শতাংশ চিহ্নের ক্ষেত্রেও তাই। থাকলে সেটি infer হওয়া অংশের নয়, টেমপ্লেট লিটারেল টাইপের অংশ হবে।

এখন বাকি শুধু সংখ্যা, যা `infer` দিয়ে infer করছি। সেটি ফেরত দিই:

```typescript
type ParseNumber<T extends string> =
  T extends `${ParseSign<T>}${infer N}${ParsePercent<T>}` ? N : "";
```

নিশ্চয়ই বুঝে গেছেন এগুলো কীভাবে মেলাতে হবে। চ্যালেঞ্জের শর্ত অনুযায়ী তিন উপাদানের টাপল ফেরত দিতে হবে। তাই করি এবং আমাদের টাইপগুলো দিয়ে ভরি:

```typescript
type PercentageParser<A extends string> = [
  ParseSign<A>,
  ParseNumber<A>,
  ParsePercent<A>,
];
```

অভিনন্দন! টাইপ সিস্টেমে একটি সরল পার্সার বানিয়ে ফেললাম।

## তথ্যসূত্র

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)

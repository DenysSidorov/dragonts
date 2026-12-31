---
id: 2070
title: Drop Char
lang: bn
level: medium
tags: template-literal infer
origin: ghaiklor
---

## চ্যালেঞ্জ

স্ট্রিং থেকে নির্দিষ্ট অক্ষরটি বাদ দিন।

উদাহরণস্বরূপ:

```ts
type Butterfly = DropChar<' b u t t e r f l y ! ', ' '> // 'butterfly!'
```

## সমাধান

এই চ্যালেঞ্জ সমাধান করতে টেমপ্লেট লিটারেল টাইপ জানা দরকার। TypeScript হ্যান্ডবুকে এগুলো নিয়ে [আরও পড়তে পারেন](https://www.typescriptlang.org/docs/handbook/2/template-literal-types.html)।

টেমপ্লেট লিটারেল টাইপ দিয়ে স্ট্রিংয়ের দরকারি অংশ infer করে যাচাই করা যায় অংশটি প্রত্যাশামতো কি না। সবচেয়ে সহজ ক্ষেত্র দিয়ে শুরু করি: স্ট্রিংয়ের বাঁ ও ডান অংশ infer করা। তাদের মাঝের বিভাজকটি হলো দরকারি অক্ষরটি নিজেই।

```typescript
type DropChar<S, C> = S extends `${infer L}${C}${infer R}` ? never : never;
```

এভাবে লিখলে কম্পাইল ত্রুটি “Type ‘C’ is not assignable to type ‘string | number | bigint | boolean | null | undefined’.“ আসে। একটি জেনেরিক সীমাবদ্ধতা যোগ করলে ঠিক হয়ে যাবে।

```typescript
type DropChar<S, C extends string> = S extends `${infer L}${C}${infer R}`
  ? never
  : never;
```

এখন পরিষ্কার দেখা যায় আমাদের কাছে সব অংশ এবং তাদের মাঝে অক্ষর `C` আছে। `C` বাদ দিতে হবে, তাই সেটি ছাড়া বাঁ ও ডান অংশ ফেরত দিই।

```typescript
type DropChar<S, C extends string> = S extends `${infer L}${C}${infer R}`
  ? `${L}${R}`
  : never;
```

এভাবে স্ট্রিং থেকে একটি অক্ষর বাদ দিলাম। বাকিগুলো বাদ দিতে টাইপটি রিকার্সিভভাবে কল করে বাদ দেওয়া চালিয়ে যেতে হবে।

```typescript
type DropChar<S, C extends string> = S extends `${infer L}${C}${infer R}`
  ? DropChar<`${L}${R}`, C>
  : never;
```

সব ক্ষেত্র সামলানো হলো, শুধু খোঁজা প্যাটার্ন না থাকার ক্ষেত্রটি বাদে। তখন আসা স্ট্রিংটিই ফেরত দিই।

```typescript
type DropChar<S, C extends string> = S extends `${infer L}${C}${infer R}`
  ? DropChar<`${L}${R}`, C>
  : S;
```

## তথ্যসূত্র

- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/2/template-literal-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)

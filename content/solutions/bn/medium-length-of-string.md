---
id: 298
title: Length of String
lang: bn
level: medium
tags: template-literal
origin: ghaiklor
---

## চ্যালেঞ্জ

স্ট্রিং লিটারেলের দৈর্ঘ্য হিসাব করুন, যা `String#length`-এর মতো কাজ করে।

## সমাধান

প্রথমে খুব সাধারণ একটি সমাধান চেষ্টা করলাম: ইনডেক্স টাইপ দিয়ে `length` প্রপার্টি পড়া। ভেবেছিলাম, TypeScript হয়তো যথেষ্ট চালাক যে মানটি দিয়ে দেবে:

```typescript
type LengthOfString<S extends string> = S["length"];
```

দুর্ভাগ্যবশত, না। হিসাব করা টাইপ হবে `number`, সংখ্যা লিটারেল টাইপ নয়। তাই অন্য কিছু ভাবতে হবে।

স্ট্রিংয়ের প্রথম অক্ষর ও লেজ রিকার্সিভভাবে infer করতে থাকলে কেমন হয়, যতক্ষণ না প্রথম অক্ষর ফুরোয়? এভাবে রিকার্শনই হবে আমাদের গণনাকারী। এমন টাইপ লিখে শুরু করি যা স্ট্রিংয়ের প্রথম অক্ষর ও লেজ infer করে:

```typescript
type LengthOfString<S extends string> = S extends `${infer C}${infer T}`
  ? never
  : never;
```

টাইপ প্যারামিটার `C` পায় স্ট্রিংয়ের প্রথম অক্ষর আর `T` পায় লেজ। লেজ নিয়ে টাইপটি রিকার্সিভভাবে কল করতে করতে একসময় অক্ষর না থাকার ক্ষেত্রে এসে থামব:

```typescript
type LengthOfString<S extends string> = S extends `${infer C}${infer T}`
  ? LengthOfString<T>
  : never;
```

সমস্যা হলো গণনাটি কোথায় রাখব তা জানি না। আরেকটি টাইপ প্যারামিটার যোগ করে গণনা জমানো যেত, কিন্তু TypeScript টাইপ সিস্টেমে সংখ্যা নিয়ে কাজ করার উপায় দেয় না। আরেকটি টাইপ প্যারামিটার যোগ করে শুধু তার মান বাড়াতে পারলে দারুণ হতো।

তার বদলে টাইপ প্যারামিটারটিকে অক্ষরের টাপল বানাতে পারি এবং প্রতিটি রিকার্সিভ কলে তাতে প্রথম অক্ষর ভরতে পারি:

```typescript
type LengthOfString<
  S extends string,
  A extends string[],
> = S extends `${infer C}${infer T}` ? LengthOfString<T, [C, ...A]> : never;
```

আমরা স্ট্রিং লিটারেল টাইপকে তার অক্ষরগুলোর টাপলে “রূপান্তর” করি, যা আমাদের নতুন টাইপ প্যারামিটারে থাকে। কোনো অক্ষর না থাকলে (রিকার্শনের ভিত্তি অবস্থা) শুধু টাপলের দৈর্ঘ্য ফেরত দিই:

```typescript
type LengthOfString<
  S extends string,
  A extends string[],
> = S extends `${infer C}${infer T}`
  ? LengthOfString<T, [C, ...A]>
  : A["length"];
```

আরেকটি টাইপ প্যারামিটার আনায় টেস্ট ভেঙে গেল। কারণ আমাদের টাইপে এখন একটির বদলে দুটি প্যারামিটার লাগে। আমাদের টাইপ প্যারামিটারকে ডিফল্টভাবে খালি টাপল করে এটি ঠিক করি:

```typescript
type LengthOfString<
  S extends string,
  A extends string[] = [],
> = S extends `${infer C}${infer T}`
  ? LengthOfString<T, [C, ...A]>
  : A["length"];
```

## তথ্যসূত্র

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
- [Index Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)

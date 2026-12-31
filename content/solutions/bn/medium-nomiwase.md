---
id: 4260
title: AllCombinations
lang: bn
level: medium
tags: union
origin: ghaiklor
---

## চ্যালেঞ্জ

টাইপ `AllCombinations<S>` তৈরি করুন, যা স্ট্রিংয়ের এমন সব সমাবেশ ফেরত দেয় যেখানে `S`-এর প্রতিটি অক্ষর সর্বোচ্চ একবার ব্যবহৃত হয়।

উদাহরণস্বরূপ:

```ts
type AllCombinations_ABC = AllCombinations<'ABC'>;
// should be '' | 'A' | 'B' | 'C' | 'AB' | 'AC' | 'BA' | 'BC' | 'CA' | 'CB' | 'ABC' | 'ACB' | 'BAC' | 'BCA' | 'CAB' | 'CBA'
```

## সমাধান

এটি সমাধান করতে আমার কিছুটা সময় ও মানুষের কিছু ইঙ্গিত লেগেছে। কিছু জায়গায় এটি বেশ কঠিন ছিল। যতটা পারি ধাপে ধাপে ব্যাখ্যা করার চেষ্টা করব, তবে সবকিছু ভালোভাবে ব্যাখ্যা করতে পারব এমন কথা দিতে পারছি না, দুঃখিত। মন্তব্যে আলোচনা করুন, নিজের ব্যাখ্যা ও সমাধান প্রস্তাব করুন, ধন্যবাদ!

অক্ষরের সমাবেশ তৈরি করতে হবে। প্রথমেই মাথায় আসে অক্ষরগুলোর ইউনিয়ন নেওয়া, যাতে ম্যাপড টাইপে সেগুলো ধরে এগোনো যায়। স্ট্রিং থেকে অক্ষরের ইউনিয়ন পেতে এখানকার আরেকটি সমাধান দেখতে পারি: [StringToUnion](./medium-string-to-union.md)। এখানে বিস্তারিতে যাব না। কিছু না বুঝলে [StringToUnion](./medium-string-to-union.md)-এর সমাধান দেখুন।

তাহলে স্ট্রিং থেকে অক্ষরের ইউনিয়ন পাওয়ার টাইপটি এ রকম:

```typescript
type StringToUnion<S> = S extends `${infer C}${infer R}`
  ? C | StringToUnion<R>
  : never;

type R0 = StringToUnion<"ABCD">;
// type R0 = "A" | "B" | "C" | "D"
```

সংক্ষেপে, স্ট্রিংকে প্রথম অক্ষর ও বাকি অংশে ভাগ করি। প্রথম অক্ষর হয় ইউনিয়নের আইটেম, আর বাকিটা রিকার্সিভভাবে একই টাইপে যায়। এতে অক্ষরের ইউনিয়ন পাই, ঠিক যা দরকার।

অক্ষরের ইউনিয়ন থাকলে সেগুলো ধরে এগোনো সহজ হবে। যে টাইপ তৈরি করতে হবে তার খালি রূপ দিয়ে শুরু করি:

```typescript
type AllCombinations<S> = any;
```

এখানে টাইপ প্যারামিটার `S`-এ আছে যে স্ট্রিং নিয়ে কাজ করতে হবে। অক্ষরের ইউনিয়নের জন্য আরেকটি টাইপ প্যারামিটার যোগ করি এবং তার নাম দিই `U`:

```typescript
type AllCombinations<S, U = StringToUnion<S>> = any;
```

এখন `S`-এ স্ট্রিং দিয়ে আমাদের টাইপ কল করলে টাইপ প্যারামিটার `U`-তে `S`-এর অক্ষরগুলোর ইউনিয়ন থাকবে। কীভাবে কাজ করে দেখি:

```typescript
type R0 = AllCombinations<"ABCD">;
// type S = 'ABCD'
// type U = 'A' | 'B' | 'C' | 'D'
```

সমাবেশ গড়তে ইউনিয়ন থেকে একটি অক্ষর নিয়ে তার সঙ্গে অন্য সমাবেশগুলো জুড়তে হবে। অক্ষর ফুরোনো পর্যন্ত এটি চলবে। তাই এমন কন্ডিশনাল টাইপ দিয়ে শুরু করব যা যাচাই করে ইউনিয়ন খালি কি না। মনে রাখুন, অক্ষর না থাকলে `StringToUnion` টাইপ `never` ফেরত দেয়। অর্থাৎ এখানে আসলে `never` টাইপের যাচাই হচ্ছে:

```typescript
type AllCombinations<S, U = StringToUnion<S>> = U extends never ? never : never;
```

ইউনিয়ন খালি হওয়া মানে আর কোনো অক্ষর নেই, আর আমরা খালি স্ট্রিং ফেরত দিতে পারি:

```typescript
type AllCombinations<S, U = StringToUnion<S>> = U extends never ? "" : never;
```

নইলে ইউনিয়ন থেকে একটি অক্ষর ও বাকি অক্ষরগুলো নিতে হবে। বণ্টনশীল ম্যাপড টাইপ দিয়ে এটি সহজেই করা যায়। তবে একসঙ্গে বেশি কিছু না করতে আপাতত এমন ম্যাপড টাইপ যোগ করি যা শুধু অক্ষর ফেরত দেয়:

```typescript
type AllCombinations<S, U = StringToUnion<S>> = U extends never
  ? ""
  : { [C in U]: C };
```

এই টাইপ থেকে এমন অবজেক্ট টাইপ পাই যার কী ও মান স্ট্রিংয়ের অক্ষর। যেমন:

```typescript
type R0 = AllCombinations<"ABCD">;
// type R0 = { A: "A"; } | { B: "B"; } | { C: "C"; } | { D: "D"; }
```

কম্পাইলার অভিযোগ করে: “Type 'U' is not assignable to type 'string | number | symbol'”। টাইপ প্যারামিটার `U`-তে জেনেরিক সীমাবদ্ধতা যোগ করে এটি ঠিক করা যায়:

```typescript
type AllCombinations<S, U extends string = StringToUnion<S>> = U extends never
  ? ""
  : { [C in U]: C };
```

এখন প্রতিটি অক্ষরের জন্য একটি প্রপার্টি আছে, তাই একা অক্ষরের জায়গায় সমাবেশ বসানো শুরু করতে পারি। অর্থাৎ মান হিসেবে `C`-এর বদলে এমন স্ট্রিং চাই যা `C` দিয়ে শুরু এবং তারপর অন্য সমাবেশগুলো আছে:

```typescript
type AllCombinations<S, U extends string = StringToUnion<S>> = U extends never
  ? ""
  : { [C in U]: `${C}${AllCombinations<never, never>}` };
```

তবে `AllCombinations` টাইপ রিকার্সিভভাবে কল করার সময় প্যারামিটারে দুটি `never` টাইপ রেখেছি। এবার ভাবি সেখানে কী থাকা উচিত।

প্রথম টাইপ প্যারামিটার `S` হলো ইনপুট স্ট্রিং। এই ধাপে সেটি নিয়ে ভাবনা নেই, কারণ তার অক্ষরগুলোর ইউনিয়ন আমাদের কাছে আছে। দ্বিতীয় টাইপ প্যারামিটার হলো যে অক্ষরগুলো নিয়ে কাজ করতে হবে। তার একটি (`C`) আগেই জায়গায় বসে গেছে, তাই সেটি ছাড়া বাকিগুলো দিতে হবে। তাই ইউনিয়ন থেকে `C` বাদ দিই:

```typescript
type AllCombinations<S, U extends string = StringToUnion<S>> = U extends never
  ? ""
  : { [C in U]: `${C}${AllCombinations<never, Exclude<U, C>>}` };
```

যেহেতু `U` একটি ইউনিয়ন, `never` টাইপের সঙ্গে যাচাইয়ের সময় নিশ্চিত করতে হবে কন্ডিশনাল টাইপ সেটি বণ্টন না করে। এর জন্য দুটিকেই বর্গবন্ধনীতে মুড়ে দিই। নইলে `never` যাচাই হবে না। এ নিয়ে আরও পড়তে পারেন আরেকটি সমাধানে: [IsNever](./medium-isnever.md)।

```typescript
type AllCombinations<S, U extends string = StringToUnion<S>> = [U] extends [
  never,
]
  ? ""
  : { [C in U]: `${C}${AllCombinations<never, Exclude<U, C>>}` };
```

এ পর্যন্ত অক্ষরের সমাবেশগুলো অবজেক্ট আকারে আছে। সেগুলো আবার ইউনিয়নে বদলাতে অবজেক্ট টাইপে ইনডেক্সড অ্যাক্সেস টাইপ ব্যবহার করে `U`-এর কী ধরে সব নিতে পারি:

```typescript
type AllCombinations<S, U extends string = StringToUnion<S>> = [U] extends [
  never,
]
  ? ""
  : { [C in U]: `${C}${AllCombinations<never, Exclude<U, C>>}` }[U];
```

এভাবে কী-মানের অবজেক্ট নয়, অবজেক্টের সব মানের ইউনিয়ন পেলাম, অর্থাৎ আমাদের সমাবেশগুলো।

ধাঁধার শেষ টুকরোটি হলো ইউনিয়নে খালি স্ট্রিং যোগ করা:

```typescript
type AllCombinations<S, U extends string = StringToUnion<S>> = [U] extends [
  never,
]
  ? ""
  : "" | { [C in U]: `${C}${AllCombinations<never, Exclude<U, C>>}` }[U];
```

দুটি টাইপসহ পুরো সমাধান:

```typescript
type StringToUnion<S> = S extends `${infer C}${infer R}`
  ? C | StringToUnion<R>
  : never;

type AllCombinations<S, U extends string = StringToUnion<S>> = [U] extends [
  never,
]
  ? ""
  : "" | { [C in U]: `${C}${AllCombinations<never, Exclude<U, C>>}` }[U];
```

## তথ্যসূত্র

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Generic Constraints](https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-constraints)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Distributive Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#distributive-conditional-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/2/template-literal-types.html)
- [Union Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#union-types)
- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)

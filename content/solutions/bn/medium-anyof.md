---
id: 949
title: AnyOf
lang: bn
level: medium
tags: array
origin: ghaiklor
---

## চ্যালেঞ্জ

টাইপ সিস্টেমে Python-এর মতো `any` ফাংশন তৈরি করুন। টাইপটি একটি অ্যারে নেয় এবং অ্যারের কোনো উপাদান সত্য হলে `true` ফেরত দেয়। অ্যারে খালি হলে `false` ফেরত দিন।

উদাহরণস্বরূপ:

```ts
type Sample1 = AnyOf<[1, "", false, [], {}]> // expected to be true.
type Sample2 = AnyOf<[0, "", false, [], {}]> // expected to be false.
```

## সমাধান

চ্যালেঞ্জটি দেখে প্রথমেই [বণ্টনশীল কন্ডিশনাল টাইপ](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#distributive-conditional-types) ব্যবহারের কথা মাথায় এসেছিল।

`T[number]` দিয়ে টাপলের সব উপাদানের ইউনিয়ন পাওয়া যায়। উপাদানের ইউনিয়ন ধরে এগোলে `false` বা `true` টাইপের একটি ইউনিয়ন পাই। সব উপাদান `false` ফেরত দিলে ফলাফল হবে `false` লিটারেল টাইপ। কিন্তু একটি `true` জাতীয় উপাদান থাকলেও `true` লিটারেল টাইপ চলে আসে। তখন ইউনিয়নে `false` ও `true` দুটিই থাকবে, যা মিলে `boolean`। ইউনিয়নের ফলাফলকে `false` লিটারেল টাইপের সঙ্গে তুলনা করলে বোঝা যায় কোনো `true` উপাদান ছিল কি না।

কিন্তু এর কোডটি বেশ অদ্ভুত হয়ে দাঁড়াল। আমার পছন্দ হয়নি, দেখুন:

```typescript
type AnyOf<T extends readonly any[], I = T[number]> = (
  I extends any ? (I extends Falsy ? false : true) : never
) extends false
  ? false
  : true;
```

তাই ভাবতে লাগলাম, এটিকে কি আরও সহজে রক্ষণাবেক্ষণযোগ্য করা যায়? দেখা গেল, যায়। টাপল টাইপ থেকে ইনফারেন্স আর ভ্যারিয়াডিক টাপল টাইপের মিশ্রণ মনে করুন। [Last](./medium-last.md), [Pop](./medium-pop.md) ও এ ধরনের চ্যালেঞ্জ সমাধানের সময় আমরা এগুলো ব্যবহার করেছি।

টাপল থেকে একটি উপাদান ও বাকি সব infer করে শুরু করি:

```typescript
type AnyOf<T extends readonly any[]> = T extends [infer H, ...infer T]
  ? never
  : never;
```

infer করা উপাদান `H` মিথ্যাসম (falsy) কি না কীভাবে যাচাই করব? আগে এমন একটি টাইপ গড়তে পারি যা falsy টাইপগুলো বোঝায়। এর নাম দিই `Falsy`:

```typescript
type Falsy = 0 | "" | false | [] | { [P in any]: never };
```

falsy মানের টাইপ থাকলে কন্ডিশনাল টাইপ দিয়ে যাচাই করতে পারি `H` সেই টাইপকে extend করে কি না:

```typescript
type AnyOf<T extends readonly any[]> = T extends [infer H, ...infer T]
  ? H extends Falsy
    ? never
    : never
  : never;
```

উপাদানটি falsy হলে কী করব? তার মানে আমরা এখনও খুঁজছি অন্তত একটি truthy উপাদান আছে কি না। তাই রিকার্সিভভাবে এগোই:

```typescript
type AnyOf<T extends readonly any[]> = T extends [infer H, ...infer T]
  ? H extends Falsy
    ? AnyOf<T>
    : never
  : never;
```

অবশেষে যখন দেখা যায় উপাদানটি falsy নয়, তখন সেটি truthy। রিকার্শন চালিয়ে যাওয়ার আর মানে নেই, কারণ আমরা জেনে গেছি truthy উপাদান আছে। তাই `true` লিটারেল টাইপ ফেরত দিয়ে রিকার্শন থেকে বেরিয়ে আসি:

```typescript
type AnyOf<T extends readonly any[]> = T extends [infer H, ...infer T]
  ? H extends Falsy
    ? AnyOf<T>
    : true
  : never;
```

শেষ অবস্থাটি হলো খালি টাপল। তখন আমাদের ইনফারেন্স কাজ করবে না, অর্থাৎ নিশ্চিতভাবেই কোনো truthy উপাদান নেই। এ ক্ষেত্রে `false` ফেরত দেওয়া যায়:

```typescript
type AnyOf<T extends readonly any[]> = T extends [infer H, ...infer T]
  ? H extends Falsy
    ? AnyOf<T>
    : true
  : false;
```

এভাবে আমরা টাইপ সিস্টেমে `AnyOf` ফাংশন তৈরি করলাম। দেখার সুবিধার জন্য পুরো কোডটি এখানে:

```typescript
type Falsy = 0 | "" | false | [] | { [P in any]: never };

type AnyOf<T extends readonly any[]> = T extends [infer H, ...infer T]
  ? H extends Falsy
    ? AnyOf<T>
    : true
  : false;
```

## তথ্যসূত্র

- [Union Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#union-types)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)

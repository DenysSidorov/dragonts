---
id: 108
title: Trim
lang: bn
level: medium
tags: template-literal
origin: ghaiklor
---

## চ্যালেঞ্জ

`Trim<T>` তৈরি করুন, যা একটি নির্দিষ্ট স্ট্রিং টাইপ নেয় এবং দুই প্রান্তের ফাঁকা জায়গা সরিয়ে নতুন স্ট্রিং ফেরত দেয়।

উদাহরণস্বরূপ

```ts
type trimmed = Trim<'  Hello World  '> // expected to be 'Hello World'
```

## সমাধান

[`TrimLeft<T>`](./medium-trimleft.md)-এর মতোই কাজ (প্রায়)। সেখানে টাইপ সিস্টেমে স্ট্রিং প্রকাশ করতে [টেমপ্লেট লিটারেল টাইপ](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types) ব্যবহার করেছিলাম।

এখন তিনটি ক্ষেত্র আছে: স্ট্রিংয়ের বাঁ দিকে স্পেস, ডান দিকে স্পেস, আর দুই দিকেই স্পেস ছাড়া স্ট্রিং।

বাঁ দিকে স্পেস থাকার ক্ষেত্র দিয়ে শুরু করি। টেমপ্লেট লিটারেল টাইপকে কন্ডিশনাল টাইপের সঙ্গে মিলিয়ে স্পেস ছাড়া বাকি স্ট্রিং infer করতে পারি। এ ক্ষেত্রে স্পেস শেষ না হওয়া পর্যন্ত বাঁ দিকের স্পেস রিকার্সিভভাবে সরাই, তারপর স্ট্রিং অপরিবর্তিত ফেরত দিই:

```ts
type Trim<S> = S extends ` ${infer R}` ? Trim<R> : S;
```

বাঁ দিকে স্পেস না থাকলে দেখতে হবে ডান দিকে আছে কি না, এবং একই কাজ করতে হবে:

```ts
type Trim<S> = S extends ` ${infer R}`
  ? Trim<R>
  : S extends `${infer L} `
  ? Trim<L>
  : S;
```

এভাবে আগে বাঁ দিকের, তারপর ডান দিকের স্পেস আলাদা করি। কোনো স্পেস না থাকলে স্ট্রিংটিই ফেরত দিই।

তবে এখন কিছু টেস্ট ব্যর্থ। কারণ নতুন লাইন ও ট্যাব সামলাই না।

ইউনিয়ন টাইপটি বারবার লিখতে চাই না, তাই আলাদা টাইপ বানিয়ে স্পেসের জায়গায় তার ইউনিয়ন টাইপ বসালাম:

```ts
type Whitespace = " " | "\n" | "\t";
type Trim<S> = S extends `${Whitespace}${infer R}`
  ? Trim<R>
  : S extends `${infer L}${Whitespace}`
  ? Trim<L>
  : S;
```

## তথ্যসূত্র

- [Union Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#union-types)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive conditional types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)

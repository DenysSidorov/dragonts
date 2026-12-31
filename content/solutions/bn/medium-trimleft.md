---
id: 106
title: Trim Left
lang: bn
level: medium
tags: template-literal
origin: ghaiklor
---

## চ্যালেঞ্জ

`TrimLeft<T>` তৈরি করুন, যা একটি নির্দিষ্ট স্ট্রিং টাইপ নেয় এবং শুরুর ফাঁকা জায়গা সরিয়ে নতুন স্ট্রিং ফেরত দেয়।

উদাহরণস্বরূপ

```ts
type trimmed = TrimLeft<'  Hello World  '> // expected to be 'Hello World  '
```

## সমাধান

টাইপে টেমপ্লেট স্ট্রিং নিয়ে কাজ করতে হলে [টেমপ্লেট লিটারেল টাইপ](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types) ব্যবহার করতে হয়। এগুলো দিয়ে টাইপ সিস্টেমে স্ট্রিং প্রকাশ করা যায়।

এখানে দুটি ক্ষেত্র: বাঁ দিকে স্পেসসহ স্ট্রিং আর স্পেস ছাড়া স্ট্রিং। স্পেস থাকলে স্ট্রিংয়ের অন্য অংশ infer করে তাতে আবার স্পেস খুঁজতে হবে। নইলে infer করা অংশটি অপরিবর্তিত ফেরত দিই।

টাইপ ইনফারেন্স ব্যবহার করতে একটি কন্ডিশনাল টাইপ লিখে টেমপ্লেট লিটারেল টাইপের সঙ্গে মেলাই:

```ts
type TrimLeft<S> = S extends ` ${infer T}` ? TrimLeft<T> : S;
```

দেখা গেল এটি সমাধান নয়। কিছু টেস্ট পাস হয় না। কারণ নতুন লাইন ও ট্যাব সামলাই না। স্পেসের জায়গায় এই তিনটির ইউনিয়ন বসিয়ে ঠিক করি:

```ts
type TrimLeft<S> = S extends `${" " | "\n" | "\t"}${infer T}` ? TrimLeft<T> : S;
```

## তথ্যসূত্র

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)

---
id: 62
title: Type Lookup
lang: bn
level: medium
tags: union map
origin: ghaiklor
---

## চ্যালেঞ্জ

কখনও কখনও আপনি ইউনিয়নে কোনো টাইপকে তার বৈশিষ্ট্য দিয়ে খুঁজতে চাইতে পারেন।

এই চ্যালেঞ্জে আমরা `Cat | Dog` ইউনিয়নে সাধারণ ফিল্ড `type` ধরে খুঁজে সংশ্লিষ্ট টাইপটি পেতে চাই। অর্থাৎ নিচের উদাহরণে `LookUp<Dog | Cat, 'dog'>` থেকে `Dog` এবং `LookUp<Dog | Cat, 'cat'>` থেকে `Cat` পাওয়ার কথা।

```ts
interface Cat {
  type: 'cat'
  breeds: 'Abyssinian' | 'Shorthair' | 'Curl' | 'Bengal'
}

interface Dog {
  type: 'dog'
  breeds: 'Hound' | 'Brittany' | 'Bulldog' | 'Boxer'
  color: 'brown' | 'white' | 'black'
}

type MyDogType = LookUp<Cat | Dog, 'dog'> // expected to be `Dog`
```

## সমাধান

প্রথমে ভেবেছিলাম অনেক ব্যাখ্যাসহ বিশাল সমাধান হবে, কিন্তু দেখা গেল অসাধারণ কিছু নেই।

আমরা TypeScript-এর [কন্ডিশনাল টাইপ](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-2-8.html#conditional-types) চিনি এবং জানি এগুলো দিয়ে যাচাই করা যায় টাইপটি নির্দিষ্ট কাঠামোয় (যদি এভাবে বলা যায়) অ্যাসাইন করা যায় কি না।

তাহলে দেখি `U`-কে `{ type: T }`-তে অ্যাসাইন করা যায় কি না:

```ts
type LookUp<U, T> = U extends { type: T } ? U : never;
```

খেয়াল করার মতো বিষয় হলো, TypeScript-এ কন্ডিশনাল টাইপ [বণ্টনশীল](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-2-8.html#distributive-conditional-types)। তাই ইউনিয়নের প্রতিটি আইটেম আমাদের শর্ত দিয়ে যাচাই হবে।

## তথ্যসূত্র

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Distributive Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#distributive-conditional-types)

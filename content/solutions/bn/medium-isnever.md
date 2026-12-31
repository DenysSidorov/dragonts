---
id: 1042
title: IsNever
lang: bn
level: medium
tags: union utils
origin: ghaiklor
---

## চ্যালেঞ্জ

টাইপ IsNever তৈরি করুন, যা ইনপুট টাইপ `T` নেয়। টাইপটি `never`-এ পৌঁছালে `true` ফেরত দিন, নইলে `false`।

উদাহরণস্বরূপ:

```ts
type A = IsNever<never> // expected to be true
type B = IsNever<undefined> // expected to be false
type C = IsNever<null> // expected to be false
type D = IsNever<[]> // expected to be false
type E = IsNever<number> // expected to be false
```

## সমাধান

সবচেয়ে স্পষ্ট সমাধান হলো কন্ডিশনাল টাইপ দিয়ে যাচাই করা টাইপটিকে `never`-এ অ্যাসাইন করা যায় কি না। টাইপ `T`-কে `never`-এ অ্যাসাইন করা গেলে `true` ফেরত দিই, নইলে `false`।

```typescript
type IsNever<T> = T extends never ? true : false;
```

দুঃখের বিষয়, `never`-এর নিজের টেস্টটিই পাস হয় না। কেন এমন?

বাঁ দিকে জেনেরিক থাকলে এবং তার মাধ্যমে ইউনিয়ন দিলে `extends` বণ্টনশীল হয়ে যায়। `never` হলো খালি ইউনিয়ন, তাই `never` যখন _জেনেরিকের মাধ্যমে_ দেওয়া হয়, `extends`-এর ডান দিকে কিছুই বণ্টন হয় না এবং সবকিছু `never`-এ, অর্থাৎ খালি ইউনিয়নে পৌঁছায়।

এই বণ্টন এড়াতে `extends`-এর দুই পাশ বর্গবন্ধনীতে মুড়তে পারি। এভাবে `extends`-এর বাঁ দিকে জেনেরিক নিজে থাকে না, থাকে জেনেরিকসহ একটি টাপল।

```typescript
type IsNever<T> = [T] extends [never] ? true : false;
```

কায়দা, হ্যাক বা আসল সমাধান, যা-ই বলুন, এতে টেস্ট পাস হয় এবং টাইপটি `never` কি না যাচাই করার একটি জেনেরিক টাইপ পাওয়া যায়।

## তথ্যসূত্র

- [never type](https://www.typescriptlang.org/docs/handbook/2/narrowing.html#the-never-type)
- [Never is the empty union](https://github.com/microsoft/TypeScript/issues/31751#issuecomment-498526919)
- [Distributive Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#distributive-conditional-types)
- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)

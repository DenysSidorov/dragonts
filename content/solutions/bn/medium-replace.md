---
id: 116
title: Replace
lang: bn
level: medium
tags: template-literal
origin: ghaiklor
---

## চ্যালেঞ্জ

`Replace<S, From, To>` তৈরি করুন, যা দেওয়া স্ট্রিং `S`-এ স্ট্রিং `From`-কে একবার `To` দিয়ে বদলায়

উদাহরণস্বরূপ

```ts
type replaced = Replace<'types are fun!', 'fun', 'awesome'> // expected to be 'types are awesome!'
```

## সমাধান

ইনপুট স্ট্রিং `S` আছে, যেখানে `From`-এর মিল খুঁজে সেটি `To` দিয়ে বদলাতে হবে। অর্থাৎ স্ট্রিংকে তিন ভাগ করে প্রতিটি infer করতে হবে।

এটি দিয়েই শুরু করি। `From` পাওয়া পর্যন্ত স্ট্রিংয়ের বাঁ অংশ, `From` নিজে এবং তার পরের সবকিছু ডান অংশ হিসেবে infer করি:

```ts
type Replace<
  S,
  From extends string,
  To,
> = S extends `${infer L}${From}${infer R}` ? S : S;
```

ইনফারেন্স সফল হলে `From` পাওয়া গেছে এবং চারপাশের স্ট্রিংয়ের অংশও হাতে আছে। তাই অংশগুলো জুড়ে মিলটি বদলে নতুন টেমপ্লেট লিটারেল টাইপ ফেরত দিতে পারি:

```ts
type Replace<
  S,
  From extends string,
  To extends string,
> = S extends `${infer L}${From}${infer R}` ? `${L}${To}${R}` : S;
```

`From` খালি স্ট্রিং হওয়ার ক্ষেত্র ছাড়া সমাধানটি নির্বিঘ্নে কাজ করে। তখন TypeScript অংশগুলো infer করবে না। খালি স্ট্রিংয়ের প্রান্তিক অবস্থা যোগ করে এটি ঠিক করি:

```ts
type Replace<
  S extends string,
  From extends string,
  To extends string,
> = From extends ""
  ? S
  : S extends `${infer L}${From}${infer R}`
  ? `${L}${To}${R}`
  : S;
```

## তথ্যসূত্র

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)

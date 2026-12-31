---
id: 119
title: ReplaceAll
lang: bn
level: medium
tags: template-literal
origin: ghaiklor
---

## চ্যালেঞ্জ

`ReplaceAll<S, From, To>` তৈরি করুন, যা দেওয়া স্ট্রিং `S`-এ সব সাবস্ট্রিং `From`-কে `To` দিয়ে বদলায়

উদাহরণস্বরূপ

```ts
type replaced = ReplaceAll<'t y p e s', ' ', ''> // expected to be 'types'
```

## সমাধান

এই সমাধানটি [`Replace`](./medium-replace.md) টাইপের সমাধানের ওপর ভিত্তি করে গড়ব।

ইনপুট স্ট্রিং `S`-কে তিন ভাগ করতে হবে: `From`-এর আগের বাঁ অংশ, `From` নিজে, আর `From`-এর পরের ডান অংশ। কন্ডিশনাল টাইপ ও ইনফারেন্স দিয়ে এটি করা যায়।

স্ট্রিং infer হয়ে অংশগুলো জানা গেলে সেসব অংশ ও দরকারি `To` দিয়ে গড়া নতুন টেমপ্লেট লিটারেল টাইপ ফেরত দিতে পারি:

```ts
type ReplaceAll<
  S extends string,
  From extends string,
  To extends string,
> = From extends ""
  ? S
  : S extends `${infer L}${From}${infer R}`
  ? `${L}${To}${R}`
  : S;
```

এই সমাধান একটি মিল বদলাবে, কিন্তু আমাদের সব মিল বদলাতে হবে। নতুন স্ট্রিংটি টাইপটির নিজের প্যারামিটার হিসেবে (রিকার্সিভভাবে) দিলে সহজেই তা হয়:

```ts
type ReplaceAll<
  S extends string,
  From extends string,
  To extends string,
> = From extends ""
  ? S
  : S extends `${infer L}${From}${infer R}`
  ? ReplaceAll<`${L}${To}${R}`, From, To>
  : S;
```

তবে পরের রিকার্সিভ কলে অক্ষর অপ্রত্যাশিতভাবে বদলে যেতে পারে। যেমন, `ReplaceAll<"fooo", "fo", "f">` কল করলে `foo -> fo -> f` হয়ে যাবে। তাই আগের স্ট্রিংয়ের হিসাব রাখতে হবে:

```typescript
type ReplaceAll<
  S extends string,
  From extends string,
  To extends string,
  Before extends string = "",
> = From extends ""
  ? S
  : S extends `${Before}${infer L}${From}${infer R}`
  ? ReplaceAll<`${Before}${L}${To}${R}`, From, To, `${Before}${L}${To}`>
  : S;
```

## তথ্যসূত্র

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)

---
id: 2693
title: EndsWith
lang: bn
level: medium
tags: template-literal
origin: ghaiklor
---

## চ্যালেঞ্জ

`EndsWith<T, U>` তৈরি করুন, যা দুটি নির্দিষ্ট স্ট্রিং টাইপ নেয় এবং জানায় `T` কি `U` দিয়ে শেষ হয়

উদাহরণস্বরূপ:

```typescript
type a = EndsWith<'abc', 'bc'> // expected to be true
type b = EndsWith<'abc', 'abc'> // expected to be true
type c = EndsWith<'abc', 'd'> // expected to be false
```

## সমাধান

এই চ্যালেঞ্জটি medium বিভাগে, যদিও আমার মনে হয় না এটি সেখানে থাকা উচিত। এটি medium-এর চেয়ে বরং easy স্তরের। তবে বিচার করার আমি কে।

স্ট্রিংটি নির্দিষ্ট স্ট্রিং দিয়ে শেষ হয় কি না যাচাই করতে হবে। স্পষ্টতই টেমপ্লেট লিটারেল টাইপ কাজে আসবে।

যেকোনো স্ট্রিং বোঝায় এমন টেমপ্লেট লিটারেল টাইপ দিয়ে শুরু করি। এখনই তার বিষয়বস্তু নিয়ে মাথা ঘামাচ্ছি না, তাই এখানে `any` টাইপ রাখতে পারি:

```typescript
type EndsWith<T extends string, U extends string> = T extends `${any}`
  ? never
  : never;
```

এখানে আমরা বলছি, “শোনো কম্পাইলার, দেখো তো `T`-এর স্ট্রিং লিটারেল টাইপ `any` টাইপকে extend করে কি না।” হ্যাঁ, এটি সত্যি, করে।

এবার যে সাবস্ট্রিং যাচাই করতে হবে সেটি যোগ করি। সাবস্ট্রিংটি আসে টাইপ প্যারামিটার `U` দিয়ে, আর দেখতে হবে সেটি স্ট্রিংয়ের শেষে আছে কি না। তাহলে এভাবেই লিখি:

```typescript
type EndsWith<T extends string, U extends string> = T extends `${any}${U}`
  ? never
  : never;
```

এই গঠন দিয়ে যাচাই করি স্ট্রিংটি যেকোনো কিছু দিয়ে শুরু হলেও `U` দিয়ে শেষ হয় কি না। সহজ। বাকি শুধু ফলাফল অনুযায়ী বুলিয়ান লিটারেল টাইপ ফেরত দেওয়া:

```typescript
type EndsWith<T extends string, U extends string> = T extends `${any}${U}`
  ? true
  : false;
```

## তথ্যসূত্র

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)

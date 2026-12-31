---
id: 2688
title: StartsWith
lang: bn
level: medium
tags: template-literal
origin: ghaiklor
---

## চ্যালেঞ্জ

`StartsWith<T, U>` তৈরি করুন, যা দুটি নির্দিষ্ট স্ট্রিং টাইপ নেয় এবং জানায় `T` কি `U` দিয়ে শুরু হয়

উদাহরণস্বরূপ

```typescript
type a = StartsWith<'abc', 'ac'> // expected to be false
type b = StartsWith<'abc', 'ab'> // expected to be true
type c = StartsWith<'abc', 'abcd'> // expected to be false
```

## সমাধান

TypeScript-এর টেমপ্লেট লিটারেল টাইপ জানলে সমাধানটি একেবারে স্পষ্ট হয়ে যায়। `any` টাইপসহ প্রাথমিক টাইপ দিয়ে শুরু করি:

```typescript
type StartsWith<T, U> = any;
```

যাচাই করতে হবে ইনপুট টাইপ প্যারামিটার `T` স্ট্রিং লিটারেল `U` দিয়ে শুরু কি না। আরও সহজ করে আগে কন্ডিশনাল টাইপ দিয়ে শুধু দেখব `T` কি `U`:

```typescript
type StartsWith<T, U> = T extends `${U}` ? never : never;
```

ইনপুট টাইপ প্যারামিটার `T` টাইপ প্যারামিটার `U`-এর সমান হলে কন্ডিশনাল টাইপের সত্য শাখায় যাব। কিন্তু সমান হওয়ার দরকার নেই। দেখতে হবে সেটি `U` দিয়ে শুরু কি না। অর্থাৎ লিটারেল টাইপে `U`-এর পরে কিছু থাকলেও কিছু যায় আসে না। তাই সেখানে `any` টাইপ বসাই:

```typescript
type StartsWith<T, U> = T extends `${U}${any}` ? never : never;
```

টাইপ `T` যদি `U` দিয়ে শুরু হওয়া স্ট্রিংয়ের প্যাটার্নের সঙ্গে মেলে, `true` লিটারেল টাইপ ফেরত দিই। নইলে `false`:

```typescript
type StartsWith<T, U> = T extends `${U}${any}` ? true : false;
```

সব টেস্ট পাস হলো, তবে এখনও কম্পাইল ত্রুটি আসে: “Type ‘U’ is not assignable to type ‘string | number | bigint | boolean | null | undefined’.“। কারণ জেনেরিকে সীমাবদ্ধতা দিয়ে জানাইনি যে `U` একটি স্ট্রিং। সেটি যোগ করি:

```typescript
type StartsWith<T, U extends string> = T extends `${U}${any}` ? true : false;
```

## তথ্যসূত্র

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Generic Constraints](https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-constraints)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/2/template-literal-types.html)

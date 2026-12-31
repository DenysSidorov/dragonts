---
id: 5317
title: LastIndexOf
lang: bn
level: medium
tags: array
origin: ghaiklor
---

## চ্যালেঞ্জ

`Array.lastIndexOf`-এর টাইপ সংস্করণ তৈরি করুন। `LastIndexOf<T, U>` অ্যারে `T` ও যেকোনো `U` নেয় এবং অ্যারে `T`-তে শেষ `U`-এর ইনডেক্স ফেরত দেয়

উদাহরণস্বরূপ:

```typescript
type Res1 = LastIndexOf<[1, 2, 3, 2, 1], 2> // 3
type Res2 = LastIndexOf<[0, 0, 0], 2> // -1
```

## সমাধান

টাপলে শেষ ইনডেক্স খুঁজতে ডান দিক থেকে আইটেমটি না পাওয়া পর্যন্ত এগোনো যায়। মিল পেলে শুধু তার অবস্থান নিই। শুনতে সহজ, শুরু করি।

বরাবরের মতো, শুরু করার জন্য খালি টাইপ:

```typescript
type LastIndexOf<T, U> = any;
```

এই টাইপে দুটি টাইপ প্যারামিটার `T` ও `U` আছে, যেখানে `T` একটি টাপল আর `U` আমরা যে আইটেমটি খুঁজছি। কন্ডিশনাল টাইপ দিয়ে শুরু করি, যেখানে টাপলের দুটি অংশ infer করি: একটি শেষ আইটেম (`I`), অন্যটি বাকি অংশ (`R`):

```typescript
type LastIndexOf<T, U> = T extends [...infer R, infer I] ? never : never;
```

ডান দিকের আইটেম পেলে যাচাই করতে পারি সেটি খোঁজা আইটেমের সমান কি না। বিল্ট-ইন টাইপ `Equal` এতে সাহায্য করবে:

```typescript
type LastIndexOf<T, U> = T extends [...infer R, infer I]
  ? Equal<I, U> extends true
    ? never
    : never
  : never;
```

মিল পেলে কী? তার মানে আইটেমটি পাওয়া গেছে, কিন্তু তার ইনডেক্স কত? মিলের ইনডেক্স বাঁ দিকে বাকি অংশের দৈর্ঘ্যের সমান, তাই না? তাই সেই দৈর্ঘ্যকেই ইনডেক্স ধরতে পারি:

```typescript
type LastIndexOf<T, U> = T extends [...infer R, infer I]
  ? Equal<I, U> extends true
    ? R["length"]
    : never
  : never;
```

মিল না পেলে রিকার্সিভভাবে ইনডেক্স খোঁজা চালিয়ে যেতে হবে:

```typescript
type LastIndexOf<T, U> = T extends [...infer R, infer I]
  ? Equal<I, U> extends true
    ? R["length"]
    : LastIndexOf<R, U>
  : never;
```

সবশেষে, একেবারেই মিল না পাওয়া গেলে উত্তর হিসেবে `-1` ফেরত দিই:

```typescript
type LastIndexOf<T, U> = T extends [...infer R, infer I]
  ? Equal<I, U> extends true
    ? R["length"]
    : LastIndexOf<R, U>
  : -1;
```

## তথ্যসূত্র

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Indexed Access Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)

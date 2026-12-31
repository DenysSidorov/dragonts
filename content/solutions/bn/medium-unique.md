---
id: 5360
title: Unique
lang: bn
level: medium
tags: array
origin: ghaiklor
---

## চ্যালেঞ্জ

Lodash.uniq-এর টাইপ সংস্করণ তৈরি করুন। Unique<T> অ্যারে T নেয় এবং পুনরাবৃত্ত মান ছাড়া অ্যারে T ফেরত দেয়।

```ts
type Res = Unique<[1, 1, 2, 2, 3, 3]>; // expected to be [1, 2, 3]
type Res1 = Unique<[1, 2, 3, 4, 4, 5, 6, 7]>; // expected to be [1, 2, 3, 4, 5, 6, 7]
type Res2 = Unique<[1, "a", 2, "b", 2, "a"]>; // expected to be [1, "a", 2, "b"]
type Res3 = Unique<[string, number, 1, "a", 1, string, 2, "b", 2, number]>; // expected to be [string, number, 1, "a", 2, "b"]
type Res4 = Unique<[unknown, unknown, any, any, never, never]>; // expected to be [unknown, any, never]
```

## সমাধান

এই চ্যালেঞ্জে টাইপ সিস্টেমে lodash-এর `.uniq()` ফাংশন তৈরি করতে হবে। টাইপটি একটি টাইপ প্যারামিটার নেবে, যা উপাদানের টাপল। তা থেকে পুনরাবৃত্ত উপাদান বাদ দিয়ে শুধু অনন্যগুলো রাখতে হবে।

প্রাথমিক টাইপ দিয়ে শুরু করছি:

```typescript
type Unique<T> = any;
```

উপাদানটি টাপলে অনন্য কি না দেখতে হলে আগে সেটি পেতে হবে। এর জন্য কন্ডিশনাল টাইপে ইনফারেন্স ব্যবহার করব।

তবে উল্টো ক্রমে করব। প্রত্যাশিত ফলাফলে অনন্য উপাদানের ক্রমটি খেয়াল করুন। `[infer H, ...infer T]`-এর মতো করলে চূড়ান্ত ফলাফল ভুল ক্রমে হবে। তাই টাপলের শেষ উপাদানকে আইটেম হিসেবে নিই, আর বাকি টাপল যায় মাথায়:

```typescript
type Unique<T> = T extends [...infer H, infer T] ? never : never;
```

এখন টাইপ প্যারামিটার `T`-তে উপাদানটি আছে, কী যাচাই করব? উপাদান `T` টাপলের অন্য অংশে, অর্থাৎ মাথায় আছে কি না:

```typescript
type Unique<T> = T extends [...infer H, infer T]
  ? T extends H[number]
    ? never
    : never
  : never;
```

কন্ডিশনাল টাইপ `T extends H[number]` দিয়ে দেখতে পারি টাইপ `T`, `H`-এর উপাদানগুলোর ইউনিয়নে আছে কি না। থাকলে `T` পুনরাবৃত্ত এবং সেটি বাদ দিতে হবে। অর্থাৎ মাথায় যা আছে শুধু তাই ফেরত দিই:

```typescript
type Unique<T> = T extends [...infer H, infer T]
  ? T extends H[number]
    ? [...Unique<H>]
    : never
  : never;
```

কিন্তু মাথায় না থাকলে উপাদানটি অনন্য! তখন টাপলে `T` রাখি:

```typescript
type Unique<T> = T extends [...infer H, infer T]
  ? T extends H[number]
    ? [...Unique<H>]
    : [...Unique<H>, T]
  : never;
```

শেষ ক্ষেত্রটি হলো ইনপুট টাইপ প্যারামিটার `T` টাপলের সঙ্গে না মেলা। তখন শুধু খালি টাপল ফেরত দিই, যাতে রিকার্সিভ কলে স্প্রেড না ভাঙে:

```typescript
type Unique<T> = T extends [...infer H, infer T]
  ? T extends H[number]
    ? [...Unique<H>]
    : [...Unique<H>, T]
  : [];
```

এভাবে অনন্য উপাদানের টাপল ফেরত দেয় এমন একটি টাইপ তৈরি করলাম।

## তথ্যসূত্র

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)

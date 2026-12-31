---
id: 5117
title: Without
lang: bn
level: medium
tags: union array
origin: ghaiklor
---

## চ্যালেঞ্জ

Lodash.without-এর টাইপ সংস্করণ তৈরি করুন। Without<T, U> অ্যারে T এবং সংখ্যা বা অ্যারে U নেয় এবং U-এর উপাদান ছাড়া অ্যারে ফেরত দেয়।

```ts
type Res = Without<[1, 2], 1>; // expected to be [2]
type Res1 = Without<[1, 2, 4, 1, 5], [1, 2]>; // expected to be [4, 5]
type Res2 = Without<[2, 3, 2, 3, 2, 3, 2, 3], [2, 3]>; // expected to be []
```

## সমাধান

চ্যালেঞ্জটি সত্যিই মজার ছিল। এমন টাইপ তৈরি করতে হবে যা টাপল থেকে আইটেম ছেঁকে বাদ দিতে পারে। প্রাথমিক টাইপ দিয়ে শুরু করি:

```typescript
type Without<T, U> = any;
```

টাপলের নির্দিষ্ট আইটেম নিয়ে কাজ করতে হবে, তাই ইনফারেন্স দিয়ে একটি আইটেম ও বাকি টাপল নিই:

```typescript
type Without<T, U> = T extends [infer H, ...infer T] ? never : never;
```

টাপল থেকে আইটেম পেলে দেখতে পারি সেটি টাইপ `U` কি না। উপাদানটি ফলাফলে যোগ করব কি না ঠিক করতে এই যাচাই দরকার:

```typescript
type Without<T, U> = T extends [infer H, ...infer T]
  ? H extends U
    ? never
    : never
  : never;
```

সেটি ইনপুট টাইপ `U`-কে “extend” করলে ফলাফলে দরকার নেই। তাই সেটি বাদ দিয়ে টাপল ফেরত দিই। তবে অন্য আইটেমও দেখতে হবে, তাই খালি টাপল নয়, আবার `Without` রিকার্সিভভাবে কল করা টাপল ফেরত দিই:

```typescript
type Without<T, U> = T extends [infer H, ...infer T]
  ? H extends U
    ? [...Without<T, U>]
    : never
  : never;
```

এভাবে `T` থেকে `U`-তে দেওয়া সবকিছু বাদ দিই। তবে যাচাইয়ে উপাদানটি বাদ দিতে না হলে উপাদানটিসহ টাপল ফেরত দিই:

```typescript
type Without<T, U> = T extends [infer H, ...infer T]
  ? H extends U
    ? [...Without<T, U>]
    : [H, ...Without<T, U>]
  : never;
```

শেষ একটি `never` টাইপ বাকি আছে। যেহেতু ভ্যারিয়াডিক টাপল টাইপ নিয়ে কাজ করছি এবং স্প্রেড করছি, `never`-এর বদলে খালি টাপল ফেরত দিতে হবে:

```typescript
type Without<T, U> = T extends [infer H, ...infer T]
  ? H extends U
    ? [...Without<T, U>]
    : [H, ...Without<T, U>]
  : [];
```

`U` প্রিমিটিভ টাইপ হলে সমাধানটি কাজ করে। কিন্তু চ্যালেঞ্জে সেটি সংখ্যার টাপলও হতে পারে। এর জন্য `H extends U`-তে টাইপ `U`-কে এমন কন্ডিশনাল টাইপে বাড়াতে পারি যা এই ক্ষেত্রটি যাচাই করে।

`U` সংখ্যার টাপল হলে সব আইটেম ইউনিয়ন হিসেবে ফেরত দিই, নইলে শুধু `U`:

```typescript
type Without<T, U> = T extends [infer H, ...infer T]
  ? H extends (U extends number[] ? U[number] : U)
    ? [...Without<T, U>]
    : [H, ...Without<T, U>]
  : [];
```

অভিনন্দন! টাইপ সিস্টেমে lodash-এর `.without()` মেথড তৈরি করে ফেললাম।

## তথ্যসূত্র

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)

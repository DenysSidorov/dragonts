---
id: 3057
title: Push
lang: bn
level: easy
tags: array
origin: ghaiklor
---

## চ্যালেঞ্জ

`Array.push`-এর জেনেরিক সংস্করণ তৈরি করুন

উদাহরণস্বরূপ:

```typescript
type Result = Push<[1, 2], '3'> // [1, 2, '3']
```

## সমাধান

এটি সত্যিই সহজ। অ্যারেতে উপাদান যোগ করার টাইপ বানাতে দুটি কাজ করতে হয়। প্রথমটি অ্যারের সব উপাদান নেওয়া, দ্বিতীয়টি সেগুলোর সঙ্গে বাড়তি একটি উপাদান যোগ করা।

অ্যারের সব উপাদান পেতে ভ্যারিয়াডিক টাপল টাইপ ব্যবহার করতে পারি। তাহলে ইনপুট টাইপ `T`-এর একই উপাদানসহ একটি অ্যারে ফেরত দিই:

```typescript
type Push<T, U> = [...T];
```

কম্পাইল ত্রুটি আসে: “A rest element type must be an array type”। অর্থাৎ যে টাইপ অ্যারের মতো নয় তাতে ভ্যারিয়াডিক টাপল টাইপ ব্যবহার করা যায় না। তাই একটি জেনেরিক সীমাবদ্ধতা যোগ করে জানাই যে আমরা কেবল অ্যারে নিয়ে কাজ করছি:

```typescript
type Push<T extends unknown[], U> = [...T];
```

এখন টাইপ প্যারামিটার `T`-তে আসা অ্যারের একটি কপি আমাদের কাছে আছে। বাকি শুধু `U`-এর উপাদানটি যোগ করা:

```typescript
type Push<T extends unknown[], U> = [...T, U];
```

এভাবে আমরা টাইপ সিস্টেমে push অপারেশন তৈরি করলাম।

## তথ্যসূত্র

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)

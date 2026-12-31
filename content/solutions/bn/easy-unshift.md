---
id: 3060
title: Unshift
lang: bn
level: easy
tags: array
origin: ghaiklor
---

## চ্যালেঞ্জ

`Array.unshift`-এর টাইপ সংস্করণ তৈরি করুন

উদাহরণস্বরূপ:

```typescript
type Result = Unshift<[1, 2], 0> // [0, 1, 2]
```

## সমাধান

[Push চ্যালেঞ্জের](./easy-push.md) সঙ্গে এর অনেক মিল আছে। সেখানে অ্যারের সব উপাদান পেতে আমরা ভ্যারিয়াডিক টাপল টাইপ ব্যবহার করেছিলাম।

এখানেও প্রায় একই কাজ করি, শুধু ক্রমটা আলাদা। প্রথমে আসা অ্যারের সব উপাদান নিই:

```typescript
type Unshift<T, U> = [...T];
```

এই কোডে কম্পাইল ত্রুটি “A rest element type must be an array type” আসে। টাইপ প্যারামিটারে একটি সীমাবদ্ধতা যোগ করে ঠিক করি:

```typescript
type Unshift<T extends unknown[], U> = [...T];
```

এখন যে অ্যারে এসেছিল ঠিক সেটিই আমাদের কাছে আছে। বাকি শুধু টাপলের শুরুতে উপাদানটি যোগ করা। তাই করি:

```typescript
type Unshift<T extends unknown[], U> = [U, ...T];
```

এভাবে আমরা টাইপ সিস্টেমে “unshift” ফাংশন তৈরি করলাম!

## তথ্যসূত্র

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Generic Constraints](https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-constraints)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)

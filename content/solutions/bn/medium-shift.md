---
id: 3062
title: Shift
lang: bn
level: medium
tags: array
origin: ghaiklor
---

## চ্যালেঞ্জ

`Array.shift`-এর টাইপ সংস্করণ তৈরি করুন

উদাহরণস্বরূপ

```typescript
type Result = Shift<[3, 2, 1]> // [2, 1]
```

## সমাধান

টাপল নিয়ে আরেকটি চ্যালেঞ্জ। এখানে টাপলের শুরুর উপাদান আর “অন্য” অংশ, অর্থাৎ লেজ, আলাদা করতে হবে। প্রাথমিক টাইপ দিয়ে শুরু করি:

```typescript
type Shift<T> = any;
```

টাপলের প্রথম উপাদান ও বাকিটা পেতে কন্ডিশনাল টাইপে ইনফারেন্স ব্যবহার করতে পারি:

```typescript
type Shift<T> = T extends [infer _, ...infer T] ? never : never;
```

প্রথম উপাদানের নাম `_`, কারণ সেটি আমাদের দরকার নেই। দরকার বাকি টাপলটি, যা ঠিক shift করা টাপলই। তাই কন্ডিশনাল টাইপের সত্য শাখা থেকে সেটি ফেরত দিই:

```typescript
type Shift<T> = T extends [infer _, ...infer T] ? T : never;
```

টাইপ প্যারামিটার `T` মাথা ও লেজের প্যাটার্নের সঙ্গে না মিললে খালি টাপল ফেরত দিন, কারণ shift করার কিছু নেই:

```typescript
type Shift<T> = T extends [infer _, ...infer T] ? T : [];
```

## তথ্যসূত্র

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)

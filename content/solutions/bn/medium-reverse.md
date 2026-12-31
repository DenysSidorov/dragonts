---
id: 3192
title: Reverse
lang: bn
level: medium
tags: tuple
origin: ghaiklor
---

## চ্যালেঞ্জ

`Array.reverse`-এর টাইপ সংস্করণ তৈরি করুন

উদাহরণস্বরূপ:

```typescript
type a = Reverse<['a', 'b']> // ['b', 'a']
type b = Reverse<['a', 'b', 'c']> // ['c', 'b', 'a']
```

## সমাধান

টাপল উল্টানো যত কঠিন মনে হয় তার চেয়ে সহজ। টাপলের শেষ উপাদান নিয়ে আরেকটি টাপলে সবার আগে বসাতে হবে। রিকার্সিভভাবে এটি করতে থাকলে শেষে উল্টানো টাপল পাই।

প্রাথমিক টাইপ দিয়ে শুরু করি, যা ধীরে ধীরে পূর্ণ করব:

```typescript
type Reverse<T> = any;
```

আগে যেমন বললাম, টাপলের শেষ উপাদান ও বাকি অংশ নিতে হবে। এর জন্য কন্ডিশনাল টাইপে ইনফারেন্স প্রয়োগ করি:

```typescript
type Reverse<T> = T extends [...infer H, infer T] ? never : never;
```

টাপলের প্রথম অংশে থাকা স্প্রেডটি খেয়াল করুন। এখানে আমরা বলছি, “TypeScript, শেষ উপাদান ছাড়া পুরো টাপল দাও, আর শেষ উপাদানটি টাইপ প্যারামিটার `T`-তে বসাও।” শেষ উপাদান পেয়ে গেলে নতুন টাপল বানিয়ে তার ভেতরে `T` বসাতে পারি:

```typescript
type Reverse<T> = T extends [...infer H, infer T] ? [T] : never;
```

এতে শেষ উপাদান প্রথমে চলে আসে। তবে টাপলের অন্য উপাদানেও একই কাজ করতে হবে। `Reverse` আবার রিকার্সিভভাবে কল করলে সহজেই হয়:

```typescript
type Reverse<T> = T extends [...infer H, infer T] ? [T, Reverse<H>] : never;
```

কিন্তু `Reverse` কল করলে টাপলের ভেতরে টাপল আসে, আর যতবার কল করি ততই গভীর হয়। আমরা তা চাই না, চাই সমতল টাপল। `Reverse` টাইপের ফলাফলে স্প্রেড অপারেটর দিয়ে সেটি সমতল করা যায়:

```typescript
type Reverse<T> = T extends [...infer H, infer T] ? [T, ...Reverse<H>] : never;
```

টাইপ প্যারামিটার `T` মাথা ও লেজের প্যাটার্নের সঙ্গে না মিললে? তখন খালি টাপল ফেরত দিই, যাতে স্প্রেড না ভাঙে:

```typescript
type Reverse<T> = T extends [...infer H, infer T] ? [T, ...Reverse<H>] : [];
```

## তথ্যসূত্র

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)

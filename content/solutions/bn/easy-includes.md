---
id: 898
title: Includes
lang: bn
level: easy
tags: array
origin: ghaiklor
---

## চ্যালেঞ্জ

টাইপ সিস্টেমে JavaScript-এর `Array.includes` ফাংশন তৈরি করুন। টাইপটি দুটি আর্গুমেন্ট নেয়। ফলাফল হবে বুলিয়ান `true` অথবা `false`।

উদাহরণস্বরূপ:

```ts
type isPillarMen = Includes<['Kars', 'Esidisi', 'Wamuu', 'Santana'], 'Dio'> // expected to be `false`
```

## সমাধান

এমন একটি টাইপ লিখে শুরু করি যা দুটি আর্গুমেন্ট নেয়: `T` (একটি টাপল) ও `U` (যা আমরা খুঁজছি)।

```typescript
type Includes<T, U> = never;
```

টাপলে কিছু খোঁজার আগে সেটিকে ইউনিয়নে “রূপান্তর” করলে সহজ হয়। এর জন্য ইনডেক্সড টাইপ ব্যবহার করতে পারি। `T[number]` লিখলে TypeScript `T`-এর সব উপাদানের ইউনিয়ন ফেরত দেয়। যেমন, `T = [1, 2, 3]` হলে `T[number]` থেকে `1 | 2 | 3` পাওয়া যাবে।

```typescript
type Includes<T, U> = T[number];
```

কিন্তু একটি ত্রুটি আসে: “Type ‘number’ cannot be used to index type ‘T’”। কারণ `T`-এর ওপর কোনো সীমাবদ্ধতা নেই। TypeScript-কে জানাতে হবে যে `T` একটি অ্যারে।

```typescript
type Includes<T extends unknown[], U> = T[number];
```

এখন আমাদের কাছে উপাদানগুলোর ইউনিয়ন আছে। কোনো উপাদান ইউনিয়নে আছে কি না কীভাবে যাচাই করব? `extends` দিয়ে দেখতে পারি `U` কি `T[number]`-এ আছে, আর থাকলে true ফেরত দিতে পারি।

```typescript
type Includes<T extends unknown[], U> = U extends T[number] ? true : false;
```

## তথ্যসূত্র

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Generic Constraints](https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-constraints)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Index Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)

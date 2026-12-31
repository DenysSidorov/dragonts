---
id: 18
title: Length of Tuple
lang: bn
level: easy
tags: tuple
origin: ghaiklor
---

## চ্যালেঞ্জ

একটি টাপল দেওয়া আছে। একটি জেনেরিক `Length` তৈরি করুন, যা টাপলটির দৈর্ঘ্য নেয়

উদাহরণস্বরূপ:

```ts
type tesla = ['tesla', 'model 3', 'model X', 'model Y']
type spaceX = ['FALCON 9', 'FALCON HEAVY', 'DRAGON', 'STARSHIP', 'HUMAN SPACEFLIGHT']

type teslaLength = Length<tesla>  // expected 4
type spaceXLength = Length<spaceX> // expected 5
```

## সমাধান

আমরা জানি, JavaScript-এ অ্যারের দৈর্ঘ্য `length` প্রপার্টি দিয়ে পাওয়া যায়। টাইপেও একই কাজ করা যায়:

```ts
type Length<T extends any> = T["length"];
```

কিন্তু এভাবে করলে কম্পাইল ত্রুটি `Type 'length' cannot be used to index type 'T'.` আসবে। TypeScript-কে ইঙ্গিত দিয়ে জানাতে পারি যে আমাদের ইনপুট টাইপ প্যারামিটারে `length` প্রপার্টি আছে:

```ts
type Length<T extends { length: number }> = T["length"];
```

তবে এ ক্ষেত্রে T অ্যারে ও স্ট্রিং দুটির সঙ্গেই মেলে। এর বদলে এভাবে যাচাই করি যে T একটি অ্যারে:

```ts
type Length<T extends readonly any[]> = T["length"];
```

## তথ্যসূত্র

- [Indexed Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)

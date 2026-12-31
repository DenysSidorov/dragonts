---
id: 13
title: Hello, World
lang: bn
level: warm
tags: warm-up
origin: ghaiklor
---

## চ্যালেঞ্জ

হ্যালো, বিশ্ব!

Type Challenges-এ আমরা যাচাইয়ের জন্য টাইপ সিস্টেমকেই ব্যবহার করি।

এই চ্যালেঞ্জে নিচের কোড এমনভাবে বদলাতে হবে যাতে টেস্টগুলো পাস করে (টাইপের কোনো ত্রুটি না থাকে)।

```ts
// expected to be string
type HelloWorld = any
```

```ts
// you should make this work
type test = Expect<Equal<HelloWorld, string>>
```

কোডিং শুরু করতে `Take the Challenge` বোতামে ক্লিক করুন! আনন্দে কোড করুন!

## সমাধান

এটি একটি ওয়ার্ম-আপ চ্যালেঞ্জ, playground, চ্যালেঞ্জ কীভাবে করতে হয় ইত্যাদি জানার জন্য। এখানে সত্যিই শুধু `any`-এর জায়গায় `string` টাইপ বসাতে হবে:

```ts
type HelloWorld = string;
```

## তথ্যসূত্র

- [Typed JavaScript at Any Scale](https://www.typescriptlang.org)
- [The TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html)
- [TypeScript for Java/C# Programmers](https://www.typescriptlang.org/docs/handbook/typescript-in-5-minutes-oop.html)
- [TypeScript for Functional Programmers](https://www.typescriptlang.org/docs/handbook/typescript-in-5-minutes-func.html)

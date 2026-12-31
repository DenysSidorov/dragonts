---
id: 2946
title: ObjectEntries
lang: bn
level: medium
tags: object-keys
origin: ghaiklor
---

## চ্যালেঞ্জ

`Object.entries`-এর টাইপ সংস্করণ তৈরি করুন

উদাহরণস্বরূপ

```typescript
interface Model {
  name: string;
  age: number;
  locations: string[] | null;
}
type modelEntries = ObjectEntries<Model> // ['name', string] | ['age', number] | ['locations', string[] | null];
```

## সমাধান

সমস্যাটি দেখে মাথায় আসে, [ম্যাপড টাইপ](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html) দিয়ে অবজেক্টের প্রতিটি কী ধরে এগিয়ে প্রতিটির জন্য `[key, typeof key]` বানানো যায়।

```ts
type ObjectEntries<T> = { [P in keyof T]: [P, T[P]] };
// { key: [key, typeof key], ... }
```

সবশেষে তৈরি হওয়া টাইপকে ইউনিয়নে বদলাতে শেষে শুধু `keyof T` জুড়ে দেব।

```ts
type ObjectEntries<T> = { [P in keyof T]: [P, T[P]] }[keyof T];
// [key, typeof key] | ...
```

জিজ্ঞেস করতে পারেন, `keyof T` জুড়লে ইউনিয়ন হয় কীভাবে? ধরুন আপনার কাছে এই অবজেক্টটি আছে:

```ts
const obj = {
  foo: "bar",
};
```

`foo` প্রপার্টি পড়তে ডট অপারেটর (`obj.foo`) বা বর্গবন্ধনী (`obj["foo"]`) ব্যবহার করতে পারেন।

ওপরের সমাধানেও একই কৌশল। যেহেতু `keyof T` হতে পারে `T`-এর যেকোনো কী, TypeScript সম্ভাব্য সব ফলাফল তৈরি করে সেগুলোকে একটি ইউনিয়ন টাইপে বদলায়।

আমাদের সমস্যায় ফিরি। কিছু টেস্ট পাস হয়েছে। ব্যর্থ টেস্টগুলো মন দিয়ে দেখলে বোঝা যায়:

- সব ঐচ্ছিক কী-কে আবশ্যক করতে হবে। এটি "Mapping Modifier" দিয়ে করা যায়।
- `Partial` টাইপ কোনো টাইপে undefined যোগ করে, তাই সেটি মাথায় রাখতে হবে।

```ts
type HandleUndefined<F, S extends keyof F> = F[S] extends infer R | undefined
  ? R
  : F[S];
type ObjectEntries<T> = {
  [P in keyof T]-?: [P, HandleUndefined<T, P>];
}[keyof T];
```

## তথ্যসূত্র

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Mapping Modifiers](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html#mapping-modifiers)

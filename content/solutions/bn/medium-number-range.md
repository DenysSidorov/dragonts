---
id: 8640
title: Number Range
lang: bn
level: medium
tags: union number
origin: ghaiklor
---

## চ্যালেঞ্জ

কখনও কখনও আমরা সংখ্যার পরিসর সীমিত করতে চাই... যেমন।

```ts
type result = NumberRange<2 , 9> //  | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 
```

## সমাধান

পাটিগণিতের চ্যালেঞ্জ আমার ভালোও লাগে, আবার লাগেও না। এগুলো কঠিন এবং কায়দার ওপর নির্ভরশীল। কঠিন বলে ভালো লাগে, আর কায়দার ওপর নির্ভরশীল বলে লাগে না।

যাক, সংখ্যা দিয়ে শুরু করি। কিছু নির্দিষ্ট সংখ্যার ইউনিয়ন চাই। এর জন্য লুকআপ টাইপ ব্যবহার করতে পারি। যেমন, 0-5 পরিসরের টাপল থাকলে `number` টাইপ দিয়ে লুকআপ করলে ইউনিয়ন পাব:

```typescript
type R0 = [0, 1, 2, 3, 4, 5][number];
// R0 is 0 | 1 | 2 | 3 | 4 | 5
```

অর্থাৎ দরকারি সংখ্যাগুলোর টাপল থাকলেই চ্যালেঞ্জ সমাধান হয়। সেটি গড়ব কীভাবে?

প্রথমে নির্দিষ্ট দৈর্ঘ্যের টাপল গড়ি। যে টাইপ সেটি গড়বে তার নাম দিই `Tuple`। এতে একটিই টাইপ প্যারামিটার `L` থাকবে, যা দিয়ে টাপলের দৈর্ঘ্য বলা হবে:

```typescript
type Tuple<L extends number> = any;
```

যেমন, দৈর্ঘ্য 2-এর টাপল গড়তে হবে। তখন টাইপ প্যারামিটার `L` হবে 2। কিসের সঙ্গে তুলনা করব?

টাপল থাকলে লুকআপ টাইপ দিয়ে `length` প্রপার্টি পড়তে পারি। এটি টাপলের দৈর্ঘ্য সংখ্যা হিসেবে দেবে। টাপলের দৈর্ঘ্য টাইপ প্যারামিটার `L`-এর সমান হলে টাপল তৈরি:

```typescript
type Tuple<L extends number> = A["length"] extends L ? never : never;
```

সংজ্ঞায় টাইপ প্যারামিটার `A` (সঞ্চায়ক) যোগ করি এবং ডিফল্টভাবে খালি রাখি, যাতে `A` সংজ্ঞায়িত নয় এমন কম্পাইল ত্রুটি ঠিক হয়:

```typescript
type Tuple<L extends number, A extends never[] = []> = A["length"] extends L
  ? never
  : never;
```

এখন সঞ্চায়কের দৈর্ঘ্য 0 আর দরকারি দৈর্ঘ্য 2, তাই শর্ত মেলে না। তখন সঞ্চায়কের দৈর্ঘ্য দরকারমতো না হওয়া পর্যন্ত নিজেকে রিকার্সিভভাবে কল করি এবং তাতে একটি উপাদান ভরি:

```typescript
type Tuple<L extends number, A extends never[] = []> = A["length"] extends L
  ? never
  : Tuple<L, [...A, never]>;
```

সঞ্চায়কের দৈর্ঘ্য পূর্ণ হলে কন্ডিশনাল টাইপের শর্ত মিলবে এবং আমরা সেটি ফেরত দিতে পারি:

```typescript
type Tuple<L extends number, A extends never[] = []> = A["length"] extends L
  ? A
  : Tuple<L, [...A, never]>;
```

এই টাইপ ব্যবহার করা বেশ সহজ। যেমন, টাপলের দৈর্ঘ্য হিসেবে 5 দিলে 5টি never পাই:

```typescript
type R0 = Tuple<5>;
// R0 is [never, never, never, never, never]
```

এমন টাইপ আছে যা দরকারি দৈর্ঘ্যের, `never` টাইপে ভরা টাপল গড়ে। এবার চ্যালেঞ্জে ফিরি।

নিম্ন (L) ও ঊর্ধ্ব (H) প্যারামিটার আছে, যা পরিসরের সর্বনিম্ন ও সর্বোচ্চ বোঝায়:

```typescript
type NumberRange<L, H> = any;
```

`never`-এ ভরা `L` দৈর্ঘ্যের টাপল গড়লে পরিসর হয় 0-L, যা ডিফল্টভাবে আরেকটি সঞ্চায়ক `A`-তে রাখি:

```typescript
type NumberRange<
  L extends number,
  H extends number,
  A extends number[] = Tuple<L>,
> = any;
```

এখন আমরা `L` অবস্থানে আছি এবং টাপলে আসল সংখ্যা ভরা শুরু করতে হবে, যেগুলো পরে ইউনিয়নে নেব। টাপলের মান তার ইনডেক্সের সমান, তাই সরাসরি `length` প্রপার্টিকেই মান হিসেবে নিতে পারি:

```typescript
type NumberRange<
  L extends number,
  H extends number,
  A extends number[] = Tuple<L>,
> = [...A, A["length"]];
```

তাহলে `L` পর্যন্ত সব `never`, আর `L` থেকে আসল সংখ্যা পাচ্ছি। `H` অবস্থান পর্যন্ত এটি রিকার্সিভভাবে করতে হবে। তাই যাচাই করি সঞ্চায়কের দৈর্ঘ্য `H`-এর সমান কি না, না হলে রিকার্শন:

```typescript
type NumberRange<
  L extends number,
  H extends number,
  A extends number[] = Tuple<L>,
> = A["length"] extends H ? never : NumberRange<L, H, [...A, A["length"]]>;
```

এ পর্যন্ত এমন টাপল পেলাম যাতে `L` অবস্থান পর্যন্ত `never` টাইপ আর `H` অবস্থান পর্যন্ত আসল সংখ্যা আছে। বাকি শুধু দৈর্ঘ্য `H`-এর সমান হলে গড়া সঞ্চায়কটি ফেরত দেওয়া:

```typescript
type NumberRange<
  L extends number,
  H extends number,
  A extends number[] = Tuple<L>,
> = A["length"] extends H ? A : NumberRange<L, H, [...A, A["length"]]>;
```

তবে সঞ্চায়কে শেষ আইটেমটি নেই। তাই `length`-এর মানও টাপলে যোগ করি:

```typescript
type NumberRange<
  L extends number,
  H extends number,
  A extends number[] = Tuple<L>,
> = A["length"] extends H
  ? [...A, A["length"]]
  : NumberRange<L, H, [...A, A["length"]]>;
```

এখন দরকারি টাপলটি আমাদের কাছে আছে। এতে `0` থেকে `L` পর্যন্ত `never` টাইপ আর `L` থেকে `H` পর্যন্ত সংখ্যা আছে। ইউনিয়নে `never` টাইপ উপেক্ষা করা হয়, তাই চিন্তা নেই। শেষ ধাপ হলো `number` টাইপ দিয়ে লুকআপ করে ইউনিয়ন নেওয়া:

```typescript
type NumberRange<
  L extends number,
  H extends number,
  A extends number[] = Tuple<L>,
> = A["length"] extends H
  ? [...A, A["length"]][number]
  : NumberRange<L, H, [...A, A["length"]]>;
```

`Tuple` টাইপসহ পুরো সমাধান:

```typescript
type Tuple<L extends number, A extends never[] = []> = A["length"] extends L
  ? A
  : Tuple<L, [...A, never]>;

type NumberRange<
  L extends number,
  H extends number,
  A extends number[] = Tuple<L>,
> = A["length"] extends H
  ? [...A, A["length"]][number]
  : NumberRange<L, H, [...A, A["length"]]>;
```

জানি, শুরুতে এসব বোঝা কঠিন। সময় নিন, কয়েকবার পড়ুন, কোডটি ধরে ধরে এগোন, শিগগিরই বুঝে যাবেন।

## তথ্যসূত্র

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Generic Constraints](https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-constraints)
- [Indexed Access Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)

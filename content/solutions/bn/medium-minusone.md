---
id: 2257
title: MinusOne
lang: bn
level: medium
tags: math
origin: ghaiklor
---

## চ্যালেঞ্জ

টাইপ হিসেবে একটি সংখ্যা (সব সময় ধনাত্মক) দেওয়া আছে। আপনার টাইপ তার চেয়ে এক কম সংখ্যা ফেরত দেবে।

উদাহরণস্বরূপ:

```ts
type Zero = MinusOne<1> // 0
type FiftyFour = MinusOne<55> // 54
```

## সমাধান

এটি সত্যিই কঠিন কাজ। সংখ্যা লিটারেল টাইপ নিয়ে কাজ করার জন্য TypeScript কিছুই দেয় না, একেবারে কিছুই না।

তাই কোনো একটা কায়দা করতে হবে, আর আমার মনে হয় না এতে মজা পাব। জেনে রাখুন, এই সমাধান বেশ হ্যাক ধরনের, আর (লেখার সময়) এর চেয়ে ভালো উপায় আছে কি না আমি জানি না।

নিজেকে জিজ্ঞেস করলাম, “লিটারেল টাইপ হিসেবে না লিখেও আমরা কোথায় সংখ্যা লিটারেল টাইপ নিয়ে কাজ করেছি?” একটিই উত্তর মাথায় এল: টাপল!

কিছু চ্যালেঞ্জে আমরা টাপল নিয়ে কাজ করে ইনডেক্সড অ্যাক্সেস টাইপ দিয়ে তার দৈর্ঘ্য নিয়েছি। সিনট্যাক্সটি মনে আছে? খুবই সহজ: সরাসরি টাপলের `length` প্রপার্টি পড়া।

তাই ভাবলাম, দরকারি দৈর্ঘ্যের (অর্থাৎ ইনপুট সংখ্যার) একটি টাপল গড়ে তা থেকে শেষ উপাদান ছাড়া অংশটি infer করি। তারপর infer করা টাপলের দৈর্ঘ্য নিই, যাতে একটি উপাদান কম।

দরকারি দৈর্ঘ্যের টাপল গড়ার সহায়ক টাইপ দিয়ে শুরু করি। এর নাম দিই `Tuple`:

```typescript
type Tuple<L extends number, T extends unknown[] = []> = never;
```

এটি টাপলের দৈর্ঘ্য ও একটি অস্থায়ী সঞ্চায়ক নেয়, যেখানে টাপলটি থাকে। এবার যাচাই করতে হবে অস্থায়ী সঞ্চায়কের দৈর্ঘ্য দরকারমতো হয়েছে কি না। এর জন্য তার `length` প্রপার্টি পড়ে দরকারি দৈর্ঘ্যের সঙ্গে তুলনা করি:

```typescript
type Tuple<L extends number, T extends unknown[] = []> = T["length"] extends L
  ? never
  : never;
```

দরকারি দৈর্ঘ্যের টাপল পেলে সেটি ফেরত দিই:

```typescript
type Tuple<L extends number, T extends unknown[] = []> = T["length"] extends L
  ? T
  : never;
```

কিন্তু দরকারি টাপল এখনও না থাকলে কোনোভাবে গড়তে হবে। এর জন্য রিকার্সিভ টাইপ ব্যবহার করে অস্থায়ী সঞ্চায়কে একটি উপাদান যোগ করি। দরকারি সংখ্যক উপাদান না হওয়া পর্যন্ত এভাবে চালিয়ে যাই:

```typescript
type Tuple<L extends number, T extends unknown[] = []> = T["length"] extends L
  ? T
  : Tuple<L, [...T, unknown]>;
```

এখন যেমন `5` প্যারামিটার দিয়ে টাইপটি কল করলে 5টি `unknown` উপাদানের টাপল পাব। সেই টাপলের `length` প্রপার্টি পড়লে পাই সংখ্যা লিটারেল টাইপ `5`। ঠিক যা চেয়েছিলাম।

এমন টাপল থেকে সংখ্যা লিটারেল টাইপ `4` পাব কীভাবে? শেষ উপাদান ছাড়া অংশটি infer করে!

```typescript
type MinusOne<T extends number> = Tuple<T> extends [...infer L, unknown]
  ? never
  : never;
```

এই গঠনে টাইপ প্যারামিটার `L`-এ শেষ `unknown` উপাদান ছাড়া টাপলটি পাব। অর্থাৎ একটি উপাদান কম এমন টাপল।

বাকি শুধু `length` প্রপার্টির টাইপ ফেরত দেওয়া:

```typescript
type MinusOne<T extends number> = Tuple<T> extends [...infer L, unknown]
  ? L["length"]
  : never;
```

এভাবে টাইপ সিস্টেমে একটি সরল বিয়োগ তৈরি করলাম। যেমন `MinusOne<5>` কল করলে ফলাফল হবে টাইপ লিটারেল `4`।

```typescript
type Tuple<L extends number, T extends unknown[] = []> = T["length"] extends L
  ? T
  : Tuple<L, [...T, unknown]>;
type MinusOne<T extends number> = Tuple<T> extends [...infer L, unknown]
  ? L["length"]
  : never;
```

তবে খেয়াল করুন, TypeScript-এর সাম্প্রতিক সংস্করণে রিকার্সিভ কলের যাচাই যোগ হয়েছে। তাই সত্যি বলতে 50-এর বড় সংখ্যার টেস্টগুলো আমরা পাস করি না। অর্থাৎ এটিকে পুরোপুরি সমাধান বলতে পারি না।

আপনার আরও ভালো ধারণা থাকলে ব্যাখ্যাসহ অবশ্যই মন্তব্যে লিখুন। ধন্যবাদ!

## তথ্যসূত্র

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Indexed Access Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)

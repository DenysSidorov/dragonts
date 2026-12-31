---
id: 12
title: Chainable Options
lang: bn
level: medium
tags: application
origin: ghaiklor
---

## চ্যালেঞ্জ

JavaScript-এ চেইন করা যায় এমন অপশন প্রায়ই ব্যবহৃত হয়। কিন্তু TypeScript-এ এসে আপনি কি এগুলোর সঠিক টাইপ দিতে পারেন?

এই চ্যালেঞ্জে একটি অবজেক্ট বা ক্লাসের (যেটি আপনার পছন্দ) টাইপ দিতে হবে, যা দুটি ফাংশন দেয়: `option(key, value)` ও `get()`। `option`-এ দেওয়া কী ও মান দিয়ে বর্তমান config টাইপ বাড়ানো যায়। চূড়ান্ত ফল পাওয়া যাবে `get` দিয়ে।

উদাহরণস্বরূপ

```ts
declare const config: Chainable

const result = config
  .option('foo', 123)
  .option('name', 'type-challenges')
  .option('bar', { value: 'Hello World' })
  .get()

// expect the type of result to be:
interface Result {
  foo: number
  name: string
  bar: {
    value: string
  }
}
```

সমস্যাটি সামলাতে js/ts-এর কোনো লজিক লেখার দরকার নেই, শুধু টাইপ স্তরে কাজ করতে হবে।

ধরে নিতে পারেন `key` কেবল `string` নেয় এবং `value` যেকোনো কিছু হতে পারে, যেমন আছে তেমনই রাখুন। একই `key` দুবার দেওয়া হবে না।

## সমাধান

এটি সত্যিই মজার একটি চ্যালেঞ্জ, যা বাস্তবেও কাজে লাগে। নানা রকম Builder প্যাটার্ন বানানোর সময় আমি নিজে এটি অনেক ব্যবহার করেছি।

লেখক আমাদের কী করতে বলছেন? দুটি মেথড `option(key, value)` ও `get()` তৈরি করতে হবে। `option(key, value)`-এর প্রতিটি পরের কলকে `key` ও `value`-এর টাইপের তথ্য কোথাও জমাতে হবে। `get()` মেথড কল না হওয়া পর্যন্ত জমানো চলতে থাকে, আর `get()` জমানো তথ্য অবজেক্ট টাইপ হিসেবে ফেরত দেয়।

লেখকের দেওয়া ইন্টারফেস দিয়ে শুরু করি:

```ts
type Chainable = {
  option(key: string, value: any): any;
  get(): any;
};
```

টাইপের তথ্য জমানোর আগে তা পেতে হবে। তাই `key`-এর `string` ও `value`-এর `any`-কে টাইপ প্যারামিটার দিয়ে বদলাই, যাতে TypeScript তাদের টাইপ infer করে টাইপ প্যারামিটারে বসাতে পারে:

```ts
type Chainable = {
  option<K, V>(key: K, value: V): any;
  get(): any;
};
```

ভালো! এখন আমাদের কাছে `key` ও `value`-এর টাইপের তথ্য আছে। TypeScript `key`-কে স্ট্রিং লিটারেল টাইপ হিসেবে আর `value`-কে সাধারণ টাইপ হিসেবে infer করবে। যেমন, `option(‘foo’, 123)` কল করলে টাইপ হবে `key = ‘foo’` ও `value = number`।

তথ্য আছে, কিন্তু সেটি জমাব কোথায়? এমন জায়গা চাই যা একের পর এক মেথড কলের মধ্যে নিজের অবস্থা ধরে রাখে। এখানে এমন একমাত্র জায়গা হলো `Chainable` টাইপ নিজেই!

`Chainable` টাইপে একটি নতুন টাইপ প্যারামিটার `O` যোগ করি, আর ভুলি না যে ডিফল্টভাবে এটি একটি খালি অবজেক্ট:

```ts
type Chainable<O = {}> = {
  option<K, V>(key: K, value: V): any;
  get(): any;
};
```

এবার সবচেয়ে মজার অংশ, মনোযোগ দিন! আমরা চাই `option(key, value)` নিজেই `Chainable` টাইপ ফেরত দিক (আমরা তো কল চেইন করতে চাই, তাই না), তবে তার টাইপ প্যারামিটারে জমানো তথ্যসহ। সঞ্চায়কে নতুন টাইপ যোগ করতে [ইন্টারসেকশন টাইপ](https://www.typescriptlang.org/docs/handbook/2/objects.html#intersection-types) ব্যবহার করি:

```ts
type Chainable<O = {}> = {
  option<K, V>(key: K, value: V): Chainable<O & { [P in K]: V }>;
  get(): any;
};
```

সামান্যই বাকি। কম্পাইল ত্রুটি আসছে: “Type ‘K’ is not assignable to type ‘string | number | symbol’.“। কারণ টাইপ প্যারামিটার `K`-কে যে `string` হতে হবে, সেই সীমাবদ্ধতা নেই:

```ts
type Chainable<O = {}> = {
  option<K extends string, V>(key: K, value: V): Chainable<O & { [P in K]: V }>;
  get(): any;
};
```

সব তৈরি! এখন ডেভেলপার `get()` মেথড কল করলে সেটিকে `Chainable`-এর টাইপ প্যারামিটার `O` ফেরত দিতে হবে, যাতে আগের `option(key, value)` কলগুলো থেকে জমানো টাইপের তথ্য আছে:

```ts
type Chainable<O = {}> = {
  option<K extends string, V>(key: K, value: V): Chainable<O & { [P in K]: V }>;
  get(): O;
};
```

## তথ্যসূত্র

- [Intersection Types](https://www.typescriptlang.org/docs/handbook/2/objects.html#intersection-types)
- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)

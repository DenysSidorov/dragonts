---
id: 5310
title: Join
lang: bn
level: medium
tags: array
origin: ghaiklor
---

## চ্যালেঞ্জ

Array.join-এর টাইপ সংস্করণ তৈরি করুন। Join<T, U> অ্যারে T এবং স্ট্রিং বা সংখ্যা U নেয় এবং U দিয়ে জোড়া দেওয়া অ্যারে T ফেরত দেয়।

```ts
type Res = Join<["a", "p", "p", "l", "e"], "-">; // expected to be 'a-p-p-l-e'
type Res1 = Join<["Hello", "World"], " ">; // expected to be 'Hello World'
type Res2 = Join<["2", "2", "2"], 1>; // expected to be '21212'
type Res3 = Join<["o"], "u">; // expected to be 'o'
```

## সমাধান

প্রথম দেখায় সবচেয়ে সহজ সমাধান হলো টাপলের আইটেম একে একে ধরে তাদের বিষয়বস্তু ও বিভাজকসহ টেমপ্লেট লিটারেল টাইপ ফেরত দেওয়া।

যে টাইপ তৈরি করতে হবে তার খালি রূপ দিয়ে শুরু করি:

```typescript
type Join<T, U> = any;
```

টাপল ধরে এগোনোর ক্লাসিক কৌশল হলো প্রথম উপাদান ও বাকিটা infer করা, তারপর রিকার্শন। আগে ইনফারেন্স যোগ করি:

```typescript
type Join<T, U> = T extends [infer S, ...infer R] ? never : never;
```

এখানে টাপলের স্ট্রিং (`S`) ও বাকি অংশ (`R`) infer করি। infer করা স্ট্রিং দিয়ে কী করব? তার পরে টাইপ প্যারামিটার `U`-এর বিভাজক জুড়তে হবে:

```typescript
type Join<T, U> = T extends [infer S, ...infer R] ? `${S}${U}` : never;
```

এমন টাইপ দিয়ে টাপলের প্রথম উপাদানে বিভাজক জুড়তে পারি। কিন্তু টাপলের শেষ পর্যন্ত এটি করতে হবে, তাই বাকিটা জোড়া দিয়ে যাই:

```typescript
type Join<T, U> = T extends [infer S, ...infer R]
  ? `${S}${U}${Join<R, U>}`
  : never;
```

তবে কোনো উপাদান না থাকার ক্ষেত্রটি বাদ পড়েছে। তখন খালি স্ট্রিং ফেরত দিই, যাতে ফলাফলে কিছু নষ্ট না হয়:

```typescript
type Join<T, U> = T extends [infer S, ...infer R]
  ? `${S}${U}${Join<R, U>}`
  : "";
```

মনে হচ্ছে সমাধানটি কাজ করে, কিন্তু কম্পাইলারের কিছু ত্রুটি আছে। আগে সেগুলো ঠিক করি। প্রথমটি হলো “Type 'S' is not assignable to type 'string | number | bigint | boolean | null | undefined'”। টাইপ প্যারামিটার `U`-তেও একই ত্রুটি। জেনেরিকে সীমাবদ্ধতা দিয়ে এটি ঠিক করা যায়:

```typescript
type Join<T extends string[], U extends string | number> = T extends [
  infer S,
  ...infer R,
]
  ? `${S}${U}${Join<R, U>}`
  : "";
```

এই সীমাবদ্ধতাগুলো নিশ্চিত করে ইনপুট টাইপ প্যারামিটার প্রত্যাশামতো। এবার কম্পাইলারকে জানাতে হবে যে আমরা যে টাইপ infer করছি তাও স্ট্রিং। তাই ইনফারেন্সের জায়গাতেও এটি যোগ করি:

```typescript
type Join<T extends string[], U extends string | number> = T extends [
  infer S extends string,
  ...infer R extends string[],
]
  ? `${S}${U}${Join<R, U>}`
  : "";
```

বেশ কাছাকাছি, তবে এখনও নয়... এই সমাধান শেষে একটি ড্যাশ যোগ করে, যা আমরা চাই না। যেমন, apple দিলে পাবেন:

```typescript
type R0 = Join<["a", "p", "p", "l", "e"], "-">;
// type R0 = "a-p-p-l-e-"
```

সেখান থেকে এটি সরাব কীভাবে? সরাসরি বিভাজক না বসিয়ে যাচাই করি আর কোনো স্ট্রিং বাকি আছে কি না:

```typescript
type Join<T extends string[], U extends string | number> = T extends [
  infer S extends string,
  ...infer R extends string[],
]
  ? `${S}${R["length"] extends 0 ? never : never}${Join<R, U>}`
  : "";
```

এর জন্য টাপল `R`-এর `length` দেখি, যেখানে বাকি অংশ আছে। বাকি অংশ খালি হলে আর কিছু করার নেই, তাই সেখানে বিভাজকের দরকার নেই:

```typescript
type Join<T extends string[], U extends string | number> = T extends [
  infer S extends string,
  ...infer R extends string[],
]
  ? `${S}${R["length"] extends 0 ? "" : never}${Join<R, U>}`
  : "";
```

অন্য সব ক্ষেত্রে বিভাজক বসাই:

```typescript
type Join<T extends string[], U extends string | number> = T extends [
  infer S extends string,
  ...infer R extends string[],
]
  ? `${S}${R["length"] extends 0 ? "" : U}${Join<R, U>}`
  : "";
```

## তথ্যসূত্র

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Generic Constraints](https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-constraints)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)
- [Indexed Access Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)

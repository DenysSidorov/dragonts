---
id: 1367
title: Remove Index Signature
lang: bn
level: medium
tags: object-keys
origin: ghaiklor
---

## চ্যালেঞ্জ

`RemoveIndexSignature<T>` তৈরি করুন, যা অবজেক্ট টাইপ থেকে ইনডেক্স সিগনেচার বাদ দেয়।

উদাহরণস্বরূপ:

```ts
type Foo = {
  [key: string]: any
  foo(): void
}

type A = RemoveIndexSignature<Foo> // expected { foo(): void }
```

## সমাধান

এখানে অবজেক্ট নিয়ে কাজ করতে হবে। নিশ্চিত থাকুন, সামনে ম্যাপড টাইপ আসবে। তবে আগে সমস্যাটি বুঝে দেখি কী দরকার।

অবজেক্ট টাইপ থেকে ইনডেক্স সিগনেচার বাদ দিতে বলা হয়েছে। সেগুলো কীভাবে প্রকাশ পায়? `keyof` অপারেটর দিয়ে উঁকি দিতে পারি।

যেমন, “Bar” টাইপে `keyof` ব্যবহার করলে পাই:

```typescript
type Bar = { [key: number]: any; bar(): void }; // number | “bar”
```

মজার ব্যাপার, অবজেক্টের নির্দিষ্ট কী-গুলো স্ট্রিং টাইপ লিটারেল হিসেবে প্রকাশ পায়। আর ইনডেক্স সিগনেচারের টাইপ শুধু `number` বা `string`-এর মতো হয়।

এ থেকে মাথায় এল, যে কী টাইপ লিটারেল নয় সেগুলো বাদ দিতে হবে। কিন্তু টাইপটি টাইপ লিটারেল কি না কীভাবে দেখব? সেটের বৈশিষ্ট্য ব্যবহার করে দেখতে পারি একটি সেট আরেকটির উপসেট কি না। যেমন, টাইপ লিটারেল “foo” string-কে extend করে, কিন্তু উল্টোটা নয়, কারণ সব string-কে ধরার পক্ষে “foo” খুবই সংকীর্ণ।

```typescript
"foo" extends string // true
string extends "foo" // false
```

এই বৈশিষ্ট্য দিয়ে এমন টাইপ বানাই যা string ও number বাদ দিয়ে শুধু টাইপ লিটারেল রাখে। আগে `string`-এর ক্ষেত্রটি যাচাই করি:

```typescript
type TypeLiteralOnly<T> = string extends T ? never : never;
```

`T` যদি `string` হয়, শর্তটি `true` হয়। `string` হলে কী করব? `never` টাইপ ফেরত দিয়ে সেটি বাদ দিই। নইলে একই যাচাই `number` টাইপের জন্য করি:

```typescript
type TypeLiteralOnly<T> = string extends T
  ? never
  : number extends T
  ? never
  : never;
```

`T` যদি `string`-ও না হয়, `number`-ও না হয়? তার মানে এটি টাইপ লিটারেল, তাই সেটি ফেরত দিই:

```typescript
type TypeLiteralOnly<T> = string extends T
  ? never
  : number extends T
  ? never
  : T;
```

এখন এমন একটি মোড়ক আছে যা ইনডেক্স সিগনেচার বাদ দিয়ে শুধু টাইপ লিটারেল ফেরত দেয়। প্রতিটি কী-তে এটি প্রয়োগ করব কীভাবে? ম্যাপড টাইপ দিয়ে!

প্রথমে টাইপটির একটি কপি বানাই:

```typescript
type RemoveIndexSignature<T> = { [P in keyof T]: T[P] };
```

কী ধরে এগোনোর সময় আমাদের মোড়ক দিয়ে সেগুলো রিম্যাপ করতে পারি। প্রতিটি কী-তে `TypeLiteralOnly` কল করি:

```typescript
type RemoveIndexSignature<T> = { [P in keyof T as TypeLiteralOnly<P>]: T[P] };
```

এভাবে কী ধরে এগোনোর সময় ইনডেক্স সিগনেচার বাদ পড়ে এবং শুধু টাইপ লিটারেল থাকে।

```typescript
type TypeLiteralOnly<T> = string extends T
  ? never
  : number extends T
  ? never
  : T;
type RemoveIndexSignature<T> = { [P in keyof T as TypeLiteralOnly<P>]: T[P] };
```

## তথ্যসূত্র

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Key remapping via as](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html#key-remapping-via-as)

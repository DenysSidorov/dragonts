---
id: 527
title: Append to Object
lang: bn
level: medium
tags: object-keys
origin: ghaiklor
---

## চ্যালেঞ্জ

এমন একটি টাইপ তৈরি করুন, যা ইন্টারফেসে নতুন ফিল্ড যোগ করে। টাইপটি তিনটি আর্গুমেন্ট নেয়। ফলাফল হবে নতুন ফিল্ডসহ একটি অবজেক্ট।

উদাহরণস্বরূপ

```ts
type Test = { id: '1' }
type Result = AppendToObject<Test, 'value', 4> // expected to be { id: '1', value: 4 }
```

## সমাধান

TypeScript-এ অবজেক্ট বা ইন্টারফেস বদলাতে সাধারণত ইন্টারসেকশন টাইপ কাজে আসে। এই চ্যালেঞ্জও ব্যতিক্রম নয়। আমি এমন একটি টাইপ লেখার চেষ্টা করলাম যা পুরো `T` ও নতুন প্রপার্টিসহ একটি অবজেক্ট নেয়:

```typescript
type AppendToObject<T, U, V> = T & { [P in U]: V };
```

দুর্ভাগ্যবশত এই সমাধানে টেস্ট পাস হয় না। টেস্ট ইন্টারসেকশন নয়, সমতল টাইপ চায়। তাই এমন অবজেক্ট টাইপ ফেরত দিতে হবে যাতে সব প্রপার্টি ও আমাদের নতুন প্রপার্টি আছে। `T`-এর প্রপার্টিগুলো ম্যাপ করে শুরু করছি:

```typescript
type AppendToObject<T, U, V> = { [P in keyof T]: T[P] };
```

এবার `T`-এর প্রপার্টির সঙ্গে আমাদের নতুন প্রপার্টি `U` যোগ করতে হবে। কৌশলটি সহজ: `in` অপারেটরে ইউনিয়ন দিতে কেউ বাধা দেয় না:

```typescript
type AppendToObject<T, U, V> = { [P in keyof T | U]: T[P] };
```

এভাবে `T`-এর সব প্রপার্টি ও `U`-এর প্রপার্টি পাব, ঠিক যা দরকার। এবার `U`-তে সীমাবদ্ধতা যোগ করে ছোটখাটো ত্রুটি ঠিক করি:

```typescript
type AppendToObject<T, U extends string, V> = { [P in keyof T | U]: T[P] };
```

TypeScript এখন শুধু একটি বিষয় সামলাতে পারে না: `P` হয়তো `T`-তে নেই, কারণ `P` হলো `T` ও `U`-এর ইউনিয়ন। এই ক্ষেত্রটি সামলাতে হবে: `P` যদি `T` থেকে আসে তাহলে `T[P]` নিই, নইলে `V` দিই:

```typescript
type AppendToObject<T, U extends string, V> = {
  [P in keyof T | U]: P extends keyof T ? T[P] : V;
};
```

## তথ্যসূত্র

- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Union Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#union-types)

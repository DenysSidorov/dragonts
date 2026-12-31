---
id: 531
title: String to Union
lang: bn
level: medium
tags: union string
origin: ghaiklor
---

## চ্যালেঞ্জ

String to Union টাইপ তৈরি করুন। টাইপটি স্ট্রিং আর্গুমেন্ট নেয়। ফলাফল হবে ইনপুটের অক্ষরগুলোর ইউনিয়ন

উদাহরণস্বরূপ

```ts
type Test = "123"
type Result = StringToUnion<Test> // expected to be "1" | "2" | "3"
```

## সমাধান

এই চ্যালেঞ্জে প্রতিটি অক্ষর ধরে এগিয়ে ইউনিয়নে যোগ করতে হবে। অক্ষর ধরে এগোনো সহজ, সেখান থেকেই শুরু করি। শুধু স্ট্রিংয়ের দুটি অংশ infer করতে হবে: প্রথম অক্ষর ও লেজ:

```typescript
type StringToUnion<T extends string> = T extends `${infer C}${infer T}`
  ? never
  : never;
```

এখানে দুটি টাইপ প্যারামিটার `C` ও `T` (যথাক্রমে অক্ষর ও লেজ) পাব। অক্ষর ধরে এগিয়ে যেতে টাইপটি রিকার্সিভভাবে কল করে তাতে লেজ দিতে হবে:

```typescript
type StringToUnion<T extends string> = T extends `${infer C}${infer T}`
  ? StringToUnion<T>
  : never;
```

এখন বাকি শুধু ইউনিয়ন। প্রথম অক্ষরটি ইউনিয়নে যোগ করতে হবে। ভিত্তি অবস্থায় `StringToUnion` থেকে `C | never` আসে, তাই শুধু `C`-এর সঙ্গে ইউনিয়ন করলেই হয়:

```typescript
type StringToUnion<T extends string> = T extends `${infer C}${infer T}`
  ? C | StringToUnion<T>
  : never;
```

## তথ্যসূত্র

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)
- [Union Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#union-types)

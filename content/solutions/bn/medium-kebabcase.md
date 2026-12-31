---
id: 612
title: KebabCase
lang: bn
level: medium
tags: template-literal
origin: ghaiklor
---

## চ্যালেঞ্জ

`camelCase` বা `PascalCase` স্ট্রিংকে `kebab-case`-এ বদলান।

`FooBarBaz` -> `foo-bar-baz`

উদাহরণস্বরূপ

```ts
type FooBarBaz = KebabCase<"FooBarBaz">
const foobarbaz: FooBarBaz = "foo-bar-baz"

type DoNothing = KebabCase<"do-nothing">
const doNothing: DoNothing = "do-nothing"
```

## সমাধান

["CamelCase"](./hard-camelcase.md) চ্যালেঞ্জের সঙ্গে এর অনেক মিল। ইনফারেন্স দিয়ে শুরু করি; প্রথম অক্ষর ও লেজ জানতে হবে।

```typescript
type KebabCase<S> = S extends `${infer C}${infer T}` ? never : never;
```

অক্ষর ও লেজের প্যাটার্ন না মিললে স্ট্রিং শেষ, আর কিছু বাকি নেই। তাই ইনপুট স্ট্রিং অপরিবর্তিত ফেরত দিই।

```typescript
type KebabCase<S> = S extends `${infer C}${infer T}` ? never : S;
```

কিন্তু প্যাটার্ন মিললে দুটি ক্ষেত্র সামলাতে হবে। একটি, যখন লেজ বড় হাতের অক্ষরে শুরু হয় না, অন্যটি যখন হয়। এটি ধরতে `Uncapitalize` টাইপ ব্যবহার করা যায়।

```typescript
type KebabCase<S> = S extends `${infer C}${infer T}`
  ? T extends Uncapitalize<T>
    ? never
    : never
  : S;
```

লেজ বড় হাতের অক্ষরে শুরু না হলে কী করব? তার মানে “Foo” বা “foo”-র মতো কিছু। তাই প্রথম অক্ষর ছোট হাতের করে লেজ যেমন আছে তেমন রাখি। বাকি অক্ষরগুলোতেও টাইপটি প্রয়োগ করে যেতে ভুলবেন না।

```typescript
type KebabCase<S> = S extends `${infer C}${infer T}`
  ? T extends Uncapitalize<T>
    ? `${Uncapitalize<C>}${KebabCase<T>}`
    : never
  : S;
```

শেষ ক্ষেত্রটি হলো যখন লেজ বড় হাতের অক্ষরে শুরু, যেমন “fooBar”। প্রথম অক্ষর ছোট হাতের করতে হবে, হাইফেন যোগ করতে হবে এবং লেজ নিয়ে রিকার্সিভভাবে এগোতে হবে। এখানে লেজ ছোট হাতের করার দরকার নেই, কারণ `Uncapitalize<C>`-তে সেটি এমনিতেই ছোট হাতের হবে।

```typescript
type KebabCase<S> = S extends `${infer C}${infer T}`
  ? T extends Uncapitalize<T>
    ? `${Uncapitalize<C>}${KebabCase<T>}`
    : `${Uncapitalize<C>}-${KebabCase<T>}`
  : S;
```

## তথ্যসূত্র

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)

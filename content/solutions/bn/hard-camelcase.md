---
id: 114
title: CamelCase
lang: bn
level: hard
tags: template-literal
origin: ghaiklor
---

## চ্যালেঞ্জ

`CamelCase<T>` তৈরি করুন, যা `snake_case` স্ট্রিংকে `camelCase`-এ রূপান্তর করে।

উদাহরণস্বরূপ

```ts
type camelCase1 = CamelCase<'hello_world_with_types'> // expected to be 'helloWorldWithTypes'
type camelCase2 = CamelCase<'HELLO_WORLD_WITH_TYPES'> // expected to be same as previous one
```

## সমাধান

স্ট্রিংয়ের অংশ infer করতে একটি সাধারণ প্যাটার্ন আছে: হাইফেন। হাইফেনের আগের সবকিছু মাথা (head) আর হাইফেনের পরের সবকিছু লেজ (tail)। এই অংশগুলো infer করি।

```typescript
type CamelCase<S> = S extends `${infer H}-${infer T}` ? never : never;
```

এমন প্যাটার্ন না থাকলে? ইনপুট স্ট্রিং অপরিবর্তিত ফেরত দিই।

```typescript
type CamelCase<S> = S extends `${infer H}-${infer T}` ? never : S;
```

কিন্তু প্যাটার্ন থাকলে হাইফেন সরিয়ে লেজের প্রথম অক্ষর বড় হাতের করতে হবে। আরও সাবস্ট্রিং থাকতে পারে তাও ভুলিনি, তাই এটি রিকার্সিভভাবে করি।

```typescript
type CamelCase<S> = S extends `${infer H}-${infer T}`
  ? `${H}${CamelCase<Capitalize<T>>}`
  : S;
```

এখন সমস্যা হলো, লেজ আগে থেকেই বড় হাতের হলে আমরা তা সামলাই না। লেজকে বড় হাতের লেজে অ্যাসাইন করা যায় কি না তা যাচাই করে এটি ঠিক করা যায়।

```typescript
type CamelCase<S> = S extends `${infer H}-${infer T}`
  ? T extends Capitalize<T>
    ? never
    : `${H}${CamelCase<Capitalize<T>>}`
  : S;
```

লেজ আগে থেকেই বড় হাতের হলে কী করব? হাইফেন রেখে দিয়ে শুধু এটি পেরিয়ে যেতে হবে। অবশ্যই এটিও রিকার্সিভভাবে করতে হবে।

```typescript
type CamelCase<S> = S extends `${infer H}-${infer T}`
  ? T extends Capitalize<T>
    ? `${H}-${CamelCase<T>}`
    : `${H}${CamelCase<Capitalize<T>>}`
  : S;
```

টেমপ্লেট লিটারেল টাইপকে "camelCase" করার একটি টাইপ পেয়ে গেলাম, দারুণ!

## তথ্যসূত্র

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)

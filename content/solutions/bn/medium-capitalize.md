---
id: 110
title: Capitalize
lang: bn
level: medium
tags: template-literal
origin: ghaiklor
---

## চ্যালেঞ্জ

`Capitalize<T>` তৈরি করুন, যা স্ট্রিংয়ের প্রথম অক্ষর বড় হাতের করে এবং বাকিটা যেমন আছে তেমন রাখে।

উদাহরণস্বরূপ

```ts
type capitalized = Capitalize<'hello world'> // expected to be 'Hello world'
```

## সমাধান

প্রথমে চ্যালেঞ্জটি বুঝতে পারিনি। স্ট্রিং লিটারেল টাইপে অক্ষর বড় হাতের করার কোনো সাধারণ সমাধান আমরা বানাতে পারি না। বিল্ট-ইন টাইপ `Capitalize` ব্যবহার করলে এটি একেবারে সোজা:

```ts
type MyCapitalize<S extends string> = Capitalize<S>;
```

আমার মনে হয় উদ্দেশ্য এটা ছিল না। বিল্ট-ইন `Capitalize` টাইপ ব্যবহার করা যাবে না, সাধারণ সমাধানও বানানো যাবে না। তাহলে এগুলো ছাড়া অক্ষর বড় হাতের করব কীভাবে? অবশ্যই অভিধান (dictionary) দিয়ে!

সমাধান সহজ রাখতে আমি শুধু দরকারি অক্ষর, অর্থাৎ `f`-এর অভিধান বানালাম:

```ts
interface CapitalizedChars {
  f: "F";
}
```

অভিধান হলো, এবার টাইপটির প্রথম অক্ষর infer করি। কন্ডিশনাল টাইপ আর ইনফারেন্সের পরিচিত গঠনটি ব্যবহার করি:

```ts
type Capitalize<S> = S extends `${infer C}${infer T}` ? C : S;
```

এখন টাইপ প্যারামিটার `C`-তে প্রথম অক্ষর আছে। যাচাই করতে হবে অক্ষরটি আমাদের অভিধানে আছে কি না। থাকলে অভিধান থেকে বড় হাতের অক্ষর ফেরত দিই, নইলে প্রথম অক্ষরটি অপরিবর্তিত ফেরত দিই:

```ts
interface CapitalizedChars {
  f: "F";
}
type Capitalize<S> = S extends `${infer C}${infer T}`
  ? `${C extends keyof CapitalizedChars ? CapitalizedChars[C] : C}${T}`
  : S;
```

## তথ্যসূত্র

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)
- [keyof and Lookup Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-2-1.html#keyof-and-lookup-types)

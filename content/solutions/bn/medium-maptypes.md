---
id: 5821
title: MapTypes
lang: bn
level: medium
tags: map object utils
origin: ghaiklor
---

## চ্যালেঞ্জ

`MapTypes<T, R>` তৈরি করুন, যা অবজেক্ট T-এর টাইপগুলোকে টাইপ R-এ সংজ্ঞায়িত অন্য টাইপে বদলায়। R-এর কাঠামো এ রকম

```ts
type StringToNumber = {
  mapFrom: string; // value of key which value is string
  mapTo: number; // will be transformed for number
}
```

### উদাহরণ:

```ts
type StringToNumber = { mapFrom: string; mapTo: number;}
MapTypes<{iWillBeANumberOneDay: string}, StringToNumber> // gives { iWillBeANumberOneDay: number; }
```

খেয়াল রাখুন, ব্যবহারকারী টাইপের ইউনিয়নও দিতে পারেন:

```ts
type StringToNumber = { mapFrom: string; mapTo: number;}
type StringToDate = { mapFrom: string; mapTo: Date;}
MapTypes<{iWillBeNumberOrDate: string}, StringToDate | StringToNumber> // gives { iWillBeNumberOrDate: number | Date; }
```

টাইপটি আমাদের ম্যাপে না থাকলে যেমন ছিল তেমনই রাখুন:

```ts
type StringToNumber = { mapFrom: string; mapTo: number;}
MapTypes<{iWillBeANumberOneDay: string, iWillStayTheSame: Function}, StringToNumber> // // gives { iWillBeANumberOneDay: number, iWillStayTheSame: Function }
```

## সমাধান

চ্যালেঞ্জে অবজেক্ট টাইপ আছে, অর্থাৎ ম্যাপড টাইপ কাজে আসবে! অবজেক্ট ধরে এগিয়ে মানের টাইপ এক থেকে অন্যটিতে ম্যাপ করতে হবে।

যে টাইপ তৈরি করতে হবে তার খালি রূপ দিয়ে শুরু করি:

```typescript
type MapTypes<T, R> = any;
```

টাইপ প্যারামিটার `T`-তে আছে যে অবজেক্ট টাইপ ম্যাপ করতে হবে, আর `R`-এ আছে ম্যাপিং। ম্যাপিংয়ের ইন্টারফেসকে টাইপ প্যারামিটার `R`-এর জেনেরিক সীমাবদ্ধতা হিসেবে সংজ্ঞায়িত করি:

```typescript
type MapTypes<T, R extends { mapFrom: unknown; mapTo: unknown }> = any;
```

ম্যাপিং করার আগে এমন সরল ম্যাপড টাইপ দিয়ে শুরু করি যা ইনপুট টাইপ `T` কপি করে:

```typescript
type MapTypes<T, R extends { mapFrom: unknown; mapTo: unknown }> = {
  [P in keyof T]: T[P];
};
```

অবজেক্ট টাইপ “কপি” করার টাইপ হাতে থাকলে তাতে ম্যাপিং যোগ করা শুরু করতে পারি। প্রথমে চ্যালেঞ্জের শর্ত অনুযায়ী যাচাই করি মানের টাইপ `mapFrom`-এর টাইপের সঙ্গে মেলে কি না:

```typescript
type MapTypes<T, R extends { mapFrom: unknown; mapTo: unknown }> = {
  [P in keyof T]: T[P] extends R["mapFrom"] ? never : never;
};
```

মিললে মানের টাইপটি `mapTo`-এর টাইপ দিয়ে বদলাতে হবে:

```typescript
type MapTypes<T, R extends { mapFrom: unknown; mapTo: unknown }> = {
  [P in keyof T]: T[P] extends R["mapFrom"] ? R["mapTo"] : never;
};
```

নইলে শর্ত অনুযায়ী মানের টাইপ ম্যাপিং ছাড়াই ফেরত দিতে হবে:

```typescript
type MapTypes<T, R extends { mapFrom: unknown; mapTo: unknown }> = {
  [P in keyof T]: T[P] extends R["mapFrom"] ? R["mapTo"] : T[P];
};
```

এ পর্যন্ত ইউনিয়ন-সংক্রান্ত একটি ছাড়া সব টেস্ট পাস হয়। চ্যালেঞ্জে বলা আছে, ম্যাপিং অবজেক্টের ইউনিয়ন হিসেবেও দেওয়া যায়।

তাই ম্যাপিংগুলো ধরেও এগোতে হবে। এর জন্য `R['mapTo']`-কে কন্ডিশনাল টাইপ দিয়ে বদলে শুরু করতে পারি। TypeScript-এ কন্ডিশনাল টাইপ বণ্টনশীল, অর্থাৎ ইউনিয়নের প্রতিটি আইটেম ধরে এগোয়। তবে এটি কেবল কন্ডিশনাল টাইপের শুরুতে থাকা টাইপের জন্য খাটে। তাই টাইপ প্যারামিটার `R` দিয়ে শুরু করে মানের টাইপের সঙ্গে মিল যাচাই করি:

```typescript
type MapTypes<T, R extends { mapFrom: unknown; mapTo: unknown }> = {
  [P in keyof T]: T[P] extends R["mapFrom"]
    ? R extends { mapFrom: T[P] }
      ? never
      : never
    : T[P];
};
```

বণ্টনশীল কন্ডিশনাল টাইপ `R` ধরে এগোবে, আর মানের টাইপ `T[P]`-এর সঙ্গে মিল পেলে ম্যাপিং ফেরত দিই:

```typescript
type MapTypes<T, R extends { mapFrom: unknown; mapTo: unknown }> = {
  [P in keyof T]: T[P] extends R["mapFrom"]
    ? R extends { mapFrom: T[P] }
      ? R["mapTo"]
      : never
    : T[P];
};
```

## তথ্যসূত্র

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Generic Constraints](https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-constraints)
- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Indexed Access Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)

---
id: 20
title: Promise.all
lang: bn
level: medium
tags: array built-in
origin: ghaiklor
---

## চ্যালেঞ্জ

`PromiseAll` ফাংশনের টাইপ দিন, যা PromiseLike অবজেক্টের অ্যারে নেয়। ফেরত মান হবে `Promise<T>`, যেখানে `T` হলো সম্পন্ন ফলাফলের অ্যারে।

```ts
const promise1 = Promise.resolve(3);
const promise2 = 42;
const promise3 = new Promise<string>((resolve, reject) => {
  setTimeout(resolve, 100, 'foo');
});

// expected to be `Promise<[number, 42, string]>`
const p = PromiseAll([promise1, promise2, promise3] as const)
```

## সমাধান

আমার মতে মজার একটি চ্যালেঞ্জ। ধাপে ধাপে ব্যাখ্যা করি।

সবচেয়ে সহজ সমাধান দিয়ে শুরু করি: `Promise<T>` ফেরত দেওয়া একটি ফাংশন। আমাদের তো `Promise<T>`-ই ফেরত দিতে হবে, যেখানে `T` হলো সম্পন্ন প্রমিসগুলোর টাইপের অ্যারে:

```ts
declare function PromiseAll<T>(values: T): Promise<T>;
```

এবার ভাবি সম্পন্ন প্রমিসের টাইপ কীভাবে হিসাব করব। শুরু করি এই তথ্য থেকে যে `values` একটি অ্যারে। টাইপে তা প্রকাশ করি। [ভ্যারিয়াডিক টাপল টাইপ](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types) দিয়ে তার টাইপগুলো খুলতে পারি, এতে উপাদান নিয়ে কাজ সহজ হয়:

```ts
declare function PromiseAll<T extends unknown[]>(values: [...T]): Promise<T>;
```

উফ, কম্পাইল ত্রুটি: “Argument of type ‘readonly [1, 2, 3]’ is not assignable to parameter of type ‘[1, 2, 3]’.“। কারণ `values` প্যারামিটারে `readonly` মডিফায়ার আশা করিনি। প্যারামিটারে মডিফায়ারটি যোগ করে ঠিক করি:

```ts
declare function PromiseAll<T extends unknown[]>(
  values: readonly [...T],
): Promise<T>;
```

এখন সমাধানটি একটি টেস্টে কাজও করে। কারণ টেস্টটিতে প্রমিস নেই। আমরা `Promise<T>` ফেরত দিই, যেখানে `T` কেবল `values` প্যারামিটারের একই টাইপের অ্যারে। কিন্তু `values`-এ `Promise` এলেই গড়বড় হয়ে যায়।

কারণ আমরা `Promise` থেকে টাইপ আনর‍্যাপ করি না, যেমন আছে তেমন ফেরত দিই। তাই `T`-কে এমন কন্ডিশনাল টাইপ দিয়ে বদলাই যা যাচাই করে উপাদানটি সত্যিই `Promise` কি না। হলে ভেতরের টাইপ, না হলে টাইপটি অপরিবর্তিত ফেরত দিই:

```ts
declare function PromiseAll<T extends unknown[]>(
  values: readonly [...T],
): Promise<T extends Promise<infer R> ? R : T>;
```

সমাধানটি তবু কাজ করে না, কারণ `T` ইউনিয়ন নয়, টাপল। তাই টাপলের প্রতিটি উপাদান ধরে এগিয়ে যাচাই করতে হবে মানটি `Promise` কি না:

```ts
declare function PromiseAll<T extends unknown[]>(
  values: readonly [...T],
): Promise<{ [P in keyof T]: T[P] extends Promise<infer R> ? R : T[P] }>;
```

## তথ্যসূত্র

- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Index Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)

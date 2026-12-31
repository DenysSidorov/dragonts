---
id: 4499
title: Chunk
lang: bn
level: medium
tags: tuple
origin: ghaiklor
---

## চ্যালেঞ্জ

আপনি কি `lodash` চেনেন? `Chunk` তার খুব কাজের একটি ফাংশন, এবার সেটি তৈরি করি। `Chunk<T, N>` দুটি আবশ্যক টাইপ প্যারামিটার নেয়: `T` হতে হবে `টাপল` আর `N` হতে হবে `পূর্ণসংখ্যা >=1`

```ts
type exp1 = Chunk<[1, 2, 3], 2> // expected to be [[1, 2], [3]]
type exp2 = Chunk<[1, 2, 3], 4> // expected to be [[1, 2, 3]]
type exp3 = Chunk<[1, 2, 3], 1> // expected to be [[1], [2], [3]]
```

## সমাধান

এই চ্যালেঞ্জটি বেশ ভুগিয়েছে। তবে শেষ পর্যন্ত এমন একটি সমাধান পেলাম যা, আমার মতে, বোঝা সহজ। চুক্তিটি ঘোষণা করে এমন একটি প্রাথমিক টাইপ দিয়ে শুরু করি:

```typescript
type Chunk<T, N> = any;
```

টাপলের খণ্ডগুলো জমাতে হবে, তাই একটি ঐচ্ছিক টাইপ প্যারামিটার `A` থাকা যুক্তিসংগত, যা `N` আকারের খণ্ড জমাবে। ডিফল্টভাবে টাইপ প্যারামিটার `A` হবে খালি টাপল:

```typescript
type Chunk<T, N, A extends unknown[] = []> = any;
```

অস্থায়ী খণ্ডের জন্য খালি সঞ্চায়ক হলে `T`-কে অংশে ভাগ করা শুরু করতে পারি। অংশগুলো হলো টাপলের প্রথম উপাদান ও বাকি সব:

```typescript
type Chunk<T, N, A extends unknown[] = []> = T extends [infer H, ...infer T]
  ? never
  : never;
```

টাপল `T`-এর অংশ পেয়ে গেলে যাচাই করতে পারি সঞ্চায়কের আকার যতটা দরকার ততটা কি না। এর জন্য তার টাইপের `length` প্রপার্টি দেখি। এটি কাজ করে, কারণ টাইপ প্যারামিটার `A`-তে জেনেরিক সীমাবদ্ধতা আছে যে এটি টাপল।

```typescript
type Chunk<T, N, A extends unknown[] = []> = T extends [infer H, ...infer T]
  ? A["length"] extends N
    ? never
    : never
  : never;
```

সঞ্চায়ক খালি হলে বা তাতে যথেষ্ট আইটেম না থাকলে, দরকারি আকার না হওয়া পর্যন্ত `T` কাটতে থাকতে হবে। এর জন্য নতুন সঞ্চায়ক দিয়ে `Chunk` টাইপ রিকার্সিভভাবে কল করি। এই সঞ্চায়কে আগের `A` এবং `T`-এর আইটেম `H` দিই:

```typescript
type Chunk<T, N, A extends unknown[] = []> = T extends [infer H, ...infer T]
  ? A["length"] extends N
    ? never
    : Chunk<T, N, [...A, H]>
  : never;
```

সঞ্চায়কের আকার দরকারি `N` না হওয়া পর্যন্ত রিকার্সিভ কল চলতে থাকে। ঠিক তখনই সঞ্চায়ক `A`-তে সঠিক আকারে সব উপাদান থাকে। এটিই প্রথম খণ্ড, যা ফলাফলে রাখতে হবে। তাই সঞ্চায়কসহ একটি নতুন টাপল ফেরত দিই:

```typescript
type Chunk<T, N, A extends unknown[] = []> = T extends [infer H, ...infer T]
  ? A["length"] extends N
    ? [A]
    : Chunk<T, N, [...A, H]>
  : never;
```

এভাবে করলে টাপল `T`-এর বাকি অংশ বাদ পড়ে যায়। তাই ফলাফল `[A]`-তে আরেকটি রিকার্সিভ কল যোগ করতে হবে, যা সঞ্চায়ক খালি করে একই প্রক্রিয়া আবার শুরু করবে:

```typescript
type Chunk<T, N, A extends unknown[] = []> = T extends [infer H, ...infer T]
  ? A["length"] extends N
    ? [A, Chunk<T, N>]
    : Chunk<T, N, [...A, H]>
  : never;
```

টাপল `T`-তে উপাদান থাকা পর্যন্ত এই রিকার্সিভ জাদু চলতে থাকে। শেষ হলে সঞ্চায়কে যা আছে তাই ফেরত দিই। কারণ সঞ্চায়কের আকার `N`-এর চেয়ে কমও হতে পারে। তখন সেটি ফেরত না দেওয়া মানে আইটেম হারানো।

```typescript
type Chunk<T, N, A extends unknown[] = []> = T extends [infer H, ...infer T]
  ? A["length"] extends N
    ? [A, Chunk<T, N>]
    : Chunk<T, N, [...A, H]>
  : [A];
```

আরেকটি ক্ষেত্রে আমরা উপাদান `H` হারাই: সঞ্চায়কের আকার পূর্ণ হয়েছে, কিন্তু infer করা `H` বাদ পড়েছে। আমাদের খণ্ডগুলো থেকে কিছু উপাদান হারিয়ে যায়, যা ঠিক নয়। এটি ঠিক করতে সঞ্চায়কের আকার `N` হলে উপাদান `H` ভুললে চলবে না:

```typescript
type Chunk<T, N, A extends unknown[] = []> = T extends [infer H, ...infer T]
  ? A["length"] extends N
    ? [A, Chunk<[H, ...T], N>]
    : Chunk<T, N, [...A, H]>
  : [A];
```

এই সমাধান কিছু ক্ষেত্র সামলায়, দারুণ। কিন্তু `Chunk` টাইপের রিকার্সিভ কল (রিকার্শনের কারণে) টাপলের ভেতরে টাপলের ভেতরে টাপল ফেরত দেয়। এটি এড়াতে `Chunk<[H, ...T], N>`-এ একটি স্প্রেড যোগ করি:

```typescript
type Chunk<T, N, A extends unknown[] = []> = T extends [infer H, ...infer T]
  ? A["length"] extends N
    ? [A, ...Chunk<[H, ...T], N>]
    : Chunk<T, N, [...A, H]>
  : [A];
```

সব টেস্ট পাস! হুররে... শুধু খালি টাপলের প্রান্তিক অবস্থাটি বাদে। এটি যাচাই করতে একটি কন্ডিশনাল টাইপ যোগ করতে পারি। ভিত্তি অবস্থায় সঞ্চায়ক খালি হলে খালি টাপল ফেরত দিই। নইলে আগের মতো সঞ্চায়ক ফেরত দিই:

```typescript
type Chunk<T, N, A extends unknown[] = []> = T extends [infer H, ...infer T]
  ? A["length"] extends N
    ? [A, ...Chunk<[H, ...T], N>]
    : Chunk<T, N, [...A, H]>
  : A[number] extends never
  ? []
  : [A];
```

টাইপ সিস্টেমে lodash-এর `.chunk()` ফাংশন তৈরি করতে এটুকুই দরকার!

## তথ্যসূত্র

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Generic Constraints](https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-constraints)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
- [Indexed Access Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)

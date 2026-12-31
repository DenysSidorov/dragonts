---
id: 3326
title: BEM Style String
lang: bn
level: medium
tags: template-literal union tuple
origin: ghaiklor
---

## চ্যালেঞ্জ

Block, Element, Modifier পদ্ধতি (BEM) হলো CSS-এ ক্লাসের নাম দেওয়ার একটি জনপ্রিয় রীতি।

যেমন, ব্লক কম্পোনেন্ট লেখা হয় `btn`, ব্লকের ওপর নির্ভরশীল উপাদান `btn__price`, আর ব্লকের চেহারা বদলানো মডিফায়ার `btn--big` বা `btn__price--warning`।

`BEM<B, E, M>` তৈরি করুন, যা এই তিনটি প্যারামিটার থেকে স্ট্রিংয়ের ইউনিয়ন বানায়। এখানে `B` স্ট্রিং লিটারেল, আর `E` ও `M` স্ট্রিংয়ের অ্যারে (খালি হতে পারে)।

## সমাধান

এই চ্যালেঞ্জে নিয়ম মেনে একটি নির্দিষ্ট স্ট্রিং গড়তে হবে। নিয়ম 3টি: Block, Element ও Modifier। সমাধানটি সহজে দেখাতে আমার প্রস্তাব, এগুলোকে তিনটি আলাদা টাইপে ভাগ করি।

প্রথমটি দিয়ে শুরু করি, অর্থাৎ Block:

```typescript
type Block<B extends string> = any;
```

এটি বেশ সহজ, কারণ এখানে শুধু ইনপুট টাইপ প্যারামিটারসহ একটি টেমপ্লেট লিটারেল টাইপ ফেরত দিতে হবে:

```typescript
type Block<B extends string> = `${B}`;
```

পরেরটি Element। এটি Block-এর মতো সরাসরি টেমপ্লেট লিটারেল টাইপ নয়, কারণ উপাদানের অ্যারে খালিও হতে পারে। তাই যাচাই করতে হবে অ্যারে খালি নয়, আর খালি না হলে স্ট্রিং গড়তে হবে। আমরা জানি, খালি অ্যারেতে `T[number]` লিখলে `never` টাইপ ফেরত আসে, তাই কন্ডিশনাল টাইপ দিয়ে এটি যাচাই করা যায়:

```typescript
type Element<E extends string[]> = E[number] extends never ? never : never;
```

উপাদানের অ্যারে খালি হলে শুধু খালি লিটারেল টাইপ ফেরত দিতে হবে (উপসর্গ `__`-সহ স্ট্রিংয়ের দরকার নেই):

```typescript
type Element<E extends string[]> = E[number] extends never ? `` : never;
```

অ্যারে খালি নয় জানলে উপসর্গ `__` যোগ করে উপাদানগুলো টেমপ্লেট লিটারেল টাইপে মেলাতে হবে:

```typescript
type Element<E extends string[]> = E[number] extends never
  ? ``
  : `__${E[number]}`;
```

একই যুক্তি শেষটিতে, অর্থাৎ Modifier-এ প্রয়োগ করি। মডিফায়ারের অ্যারে খালি হলে খালি লিটারেল টাইপ ফেরত দিন। নইলে উপসর্গসহ মডিফায়ারের ইউনিয়ন ফেরত দিন:

```typescript
type Modifier<M extends string[]> = M[number] extends never
  ? ``
  : `--${M[number]}`;
```

বাকি শুধু এই 3টি টাইপ আমাদের প্রাথমিক টাইপে মেলানো:

```typescript
type BEM<
  B extends string,
  E extends string[],
  M extends string[],
> = `${Block<B>}${Element<E>}${Modifier<M>}`;
```

4টি টাইপসহ পুরো সমাধানটি দেখতে এ রকম:

```typescript
type Block<B extends string> = `${B}`;
type Element<E extends string[]> = E[number] extends never
  ? ``
  : `__${E[number]}`;
type Modifier<M extends string[]> = M[number] extends never
  ? ``
  : `--${M[number]}`;
type BEM<
  B extends string,
  E extends string[],
  M extends string[],
> = `${Block<B>}${Element<E>}${Modifier<M>}`;
```

## তথ্যসূত্র

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Generic Constraints](https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-constraints)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/2/template-literal-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)

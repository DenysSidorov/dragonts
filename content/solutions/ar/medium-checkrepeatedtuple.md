---
id: 27958
title: CheckRepeatedTuple
lang: ar
level: medium
tags: array
origin: ghaiklor
---

## التحدي

نفّذ النوع `CheckRepeatedChars<T>` الذي يخبر هل يحتوي النوع `T` على عضو مكرر

على سبيل المثال:

```ts
type CheckRepeatedTuple<[1, 2, 3]>   // false
type CheckRepeatedTuple<[1, 2, 1]>   // true
```

## الحل

فكرة هذا التحدي هي التحقق من وجود عناصر مكررة في الـ tuple. علينا أن نأخذ كل عنصر فيه لنعرف هل هو مكرر.

لفعل ذلك يمكننا استنتاج العنصر الأول والتحقق من وجوده في بقية الـ tuple. أي أننا نستنتج العنصر الأول `F` ونتحقق من أنه يوسّع الاتحاد `Rest[number]`.

```ts
type CheckRepeatedTuple<T extends unknown[]> = T extends [
  infer F,
  ...infer Rest,
]
  ? F extends Rest[number]
    ? true
    : false
  : false;
```

إذا كان العنصر الأول `F` موجودًا في `Rest[number]` فهو مكرر، فنعيد `true`. وإن لم يكن موجودًا فإننا نستدعي `CheckRepeatedTuple` ذاتيًا من جديد مع بقية الـ tuple المسماة `Rest`، لنكرر عملية استنتاج العنصر الأول من الـ tuple المعطى.

```ts
type CheckRepeatedTuple<T extends unknown[]> = T extends [
  infer F,
  ...infer Rest,
]
  ? F extends Rest[number]
    ? true
    : CheckRepeatedTuple<Rest>
  : false;
```

## المراجع

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)

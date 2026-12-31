---
id: 3188
title: Tuple to Nested Object
lang: ar
level: medium
tags: array
origin: ghaiklor
---

## التحدي

لديك نوع tuple هو `T` لا يحتوي إلا على نوع string، ونوع `U`، ابنِ كائنًا بشكل ذاتي.

```typescript
type a = TupleToNestedObject<['a'], string> // {a: string}
type b = TupleToNestedObject<['a', 'b'], number> // {a: {b: number}}
type c = TupleToNestedObject<[], boolean> // boolean. if the tuple is empty, just return the U type
```

## الحل

لنبدأ بالمرور على الـ tuple باستنتاج محتواه.

```ts
type TupleToNestedObject<T, U> = T extends [infer F, ...infer R]
  ? never
  : never;
```

وماذا لو كان `T` فارغًا؟ في هذه الحالة نعيد النوع `U` كما هو.

```ts
type TupleToNestedObject<T, U> = T extends [infer F, ...infer R] ? never : U;
```

بما أن مفتاح `object` لا يمكن أن يكون إلا من النوع `string`، علينا التحقق مما إذا كان `F` سلسلة نصية.

```ts
type TupleToNestedObject<T, U> = T extends [infer F, ...infer R]
  ? F extends string
    ? never
    : never
  : U;
```

إذا كان نوع `F` هو `string` فإننا نريد إنشاء `object` والمرور ذاتيًا على بقية الـ tuple. بهذه الطريقة نمر على الـ tuple كله ونبني كائنًا متداخلًا حتى نصل إلى آخر عنصر في الـ tuple حيث نعيد `U` كنوع له.

```ts
type TupleToNestedObject<T, U> = T extends [infer F, ...infer R]
  ? F extends string
    ? { [P in F]: TupleToNestedObject<R, U> }
    : never
  : U;
```

## المراجع

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)

---
id: 10
title: Tuple to Union
lang: ar
level: medium
tags: infer tuple union
origin: ghaiklor
---

## التحدي

نفّذ نوعًا عامًا `TupleToUnion<T>` يغطي تحويل قيم الـ tuple إلى اتحاد قيمها.

على سبيل المثال

```ts
type Arr = ['1', '2', '3']

type Test = TupleToUnion<Arr> // expected to be '1' | '2' | '3'
```

## الحل

علينا أخذ كل العناصر من المصفوفة وتحويلها إلى اتحاد. ولحسن الحظ يوفر TypeScript ذلك في نظام أنواعه أصلًا: [أنواع البحث](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-2-1.html#keyof-and-lookup-types).

يمكننا استخدام البنية `T[number]` للحصول على اتحاد كل عناصر `T`:

```ts
type TupleToUnion<T> = T[number];
```

لكننا سنحصل على الخطأ “Type ‘number’ cannot be used to index type ‘T’“. وذلك لأن `T` بلا قيد يخبر المترجم أنه مصفوفة يمكن فهرستها. لنصلح ذلك بإضافة `extends unknown[]`:

```ts
type TupleToUnion<T extends unknown[]> = T[number];
```

## المراجع

- [Lookup Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-2-1.html#keyof-and-lookup-types)

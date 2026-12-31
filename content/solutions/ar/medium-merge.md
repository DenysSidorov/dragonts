---
id: 599
title: Merge
lang: ar
level: medium
tags: object
origin: ghaiklor
---

## التحدي

ادمج نوعين في نوع جديد. تتجاوز مفاتيح النوع الثاني مفاتيح النوع الأول.

على سبيل المثال

```ts
type foo = {
  name: string
  age: string
}
type coo = {
  age: number
  sex: string
}

type Result = Merge<foo, coo> // expected to be {name: string, age: number, sex: string}
```

## الحل

يذكرني هذا التحدي بتحدٍّ آخر هو [“append to object”](./medium-append-to-object.md). هناك استخدمنا عامل الاتحاد لجمع كل الخصائص من الكائن والسلسلة.

يمكننا استخدام الحيلة نفسها هنا لجمع كل أسماء الخصائص من الكائنين. وبهذا يحتوي نوع mapped على خصائص الكائنين معًا:

```typescript
type Merge<F, S> = { [P in keyof F | keyof S]: never };
```

بوجود أسماء الخصائص من الكائنين يمكننا البدء بأخذ أنواع قيمها. نبدأ من `S` لأن له أولوية أعلى ويمكنه تجاوز نوع القيمة من `F`. لكن علينا أيضًا التحقق من وجود الخاصية في `S`:

```typescript
type Merge<F, S> = {
  [P in keyof F | keyof S]: P extends keyof S ? S[P] : never;
};
```

إذا لم تكن الخاصية في `S` نتحقق من وجودها في `F`، فإن كانت كذلك نأخذ نوع القيمة من هناك:

```typescript
type Merge<F, S> = {
  [P in keyof F | keyof S]: P extends keyof S
    ? S[P]
    : P extends keyof F
    ? F[P]
    : never;
};
```

هكذا ندمج كائنين مع إعطاء `S` أولوية أعلى.

## المراجع

- [Union Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#union-types)
- [keyof and Lookup Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-2-1.html#keyof-and-lookup-types)
- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)

---
id: 645
title: Diff
lang: ar
level: medium
tags: object
origin: ghaiklor
---

## التحدي

احصل على `Object` يمثل الفرق بين `O` و `O1`

## الحل

من الواضح أننا سنتعامل في هذا التحدي مع الكائنات. لذلك هناك احتمال كبير أن تؤدي أنواع mapped دورها هنا.

لنبدأ بنوع mapped نمر فيه على اتحاد خصائص الكائنين. ففي النهاية، قبل حساب الفرق علينا جمع كل الخصائص من الكائنين.

```typescript
type Diff<O, O1> = { [P in keyof O | keyof O1]: never };
```

عند المرور على الخصائص علينا التحقق من وجود الخاصية في `O` أو في `O1`. لذلك علينا إضافة نوع شرطي هنا لنعرف من أين نأخذ نوع القيمة.

```typescript
type Diff<O, O1> = {
  [P in keyof O | keyof O1]: P extends keyof O
    ? O[P]
    : P extends keyof O1
    ? O1[P]
    : never;
};
```

رائع! لدينا كائن هو اتحاد كل الخصائص من الكائنين. والخطوة الأخيرة هي استبعاد الخصائص الموجودة في الكائنين معًا.

كيف يمكننا الحصول على كل الخصائص الموجودة في الكائنين معًا؟ بأنواع التقاطع! نأخذ نوع التقاطع ونستبعده من النوع mapped المسمى `P`.

```typescript
type Diff<O, O1> = {
  [P in keyof O | keyof O1 as Exclude<P, keyof O & keyof O1>]: P extends keyof O
    ? O[P]
    : P extends keyof O1
    ? O1[P]
    : never;
};
```

## المراجع

- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Key remapping in Mapped Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#key-remapping-in-mapped-types)
- [Union Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#union-types)
- [Intersection Types](https://www.typescriptlang.org/docs/handbook/2/objects.html#intersection-types)
- [Index Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [keyof and Lookup Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-2-1.html#keyof-and-lookup-types)

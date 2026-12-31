---
id: 531
title: String to Union
lang: ar
level: medium
tags: union string
origin: ghaiklor
---

## التحدي

نفّذ النوع String to Union. يأخذ النوع سلسلة نصية. ويجب أن يكون الناتج اتحادًا لحروف المدخل

على سبيل المثال

```ts
type Test = "123"
type Result = StringToUnion<Test> // expected to be "1" | "2" | "3"
```

## الحل

في هذا التحدي علينا المرور على كل حرف وإضافته إلى الاتحاد. المرور على الحروف سهل، لذلك لنبدأ به. كل ما نحتاج إليه هو استنتاج جزأين من السلسلة: الحرف الأول والذيل:

```typescript
type StringToUnion<T extends string> = T extends `${infer C}${infer T}`
  ? never
  : never;
```

سنحصل هنا على معاملي نوع `C` و `T` (الحرف والذيل على التوالي). ولمواصلة المرور على الحروف نستدعي نوعنا ذاتيًا ونمرر إليه الذيل:

```typescript
type StringToUnion<T extends string> = T extends `${infer C}${infer T}`
  ? StringToUnion<T>
  : never;
```

لم يبقَ إلا الاتحاد نفسه. علينا إضافة الحرف الأول إلى الاتحاد. وبما أن `StringToUnion` يعيد `C | never` في الحالة الأساسية، يمكننا إضافة الاتحاد مع `C` فحسب:

```typescript
type StringToUnion<T extends string> = T extends `${infer C}${infer T}`
  ? C | StringToUnion<T>
  : never;
```

## المراجع

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)
- [Union Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#union-types)

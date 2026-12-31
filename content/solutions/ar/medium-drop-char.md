---
id: 2070
title: Drop Char
lang: ar
level: medium
tags: template-literal infer
origin: ghaiklor
---

## التحدي

احذف حرفًا محددًا من سلسلة نصية.

على سبيل المثال:

```ts
type Butterfly = DropChar<' b u t t e r f l y ! ', ' '> // 'butterfly!'
```

## الحل

لحل هذا التحدي نحتاج إلى معرفة أنواع القوالب الحرفية. يمكنك [قراءة المزيد عنها](https://www.typescriptlang.org/docs/handbook/2/template-literal-types.html) في دليل TypeScript.

عند استخدام أنواع القوالب الحرفية يمكننا استنتاج الأجزاء اللازمة من السلسلة والتحقق من أن الجزء هو ما نتوقعه. لنبدأ بأبسط حالة: استنتاج الجزء الأيسر والجزء الأيمن من السلسلة. والفاصل بينهما هو الحرف المطلوب نفسه.

```typescript
type DropChar<S, C> = S extends `${infer L}${C}${infer R}` ? never : never;
```

مع هذه الصيغة نحصل على خطأ الترجمة “Type ‘C’ is not assignable to type ‘string | number | bigint | boolean | null | undefined’.“. وإضافة قيد عام ستصلح ذلك.

```typescript
type DropChar<S, C extends string> = S extends `${infer L}${C}${infer R}`
  ? never
  : never;
```

نرى الآن بوضوح أن لدينا كل الأجزاء والحرف `C` بينها. وبما أن علينا حذف `C` فإننا نعيد الجزأين الأيسر والأيمن بدونه.

```typescript
type DropChar<S, C extends string> = S extends `${infer L}${C}${infer R}`
  ? `${L}${R}`
  : never;
```

بهذه الطريقة حذفنا حرفًا واحدًا من السلسلة. وللاستمرار في حذف الباقي علينا مواصلة الحذف باستدعاء النوع ذاتيًا.

```typescript
type DropChar<S, C extends string> = S extends `${infer L}${C}${infer R}`
  ? DropChar<`${L}${R}`, C>
  : never;
```

غطينا كل الحالات ما عدا الحالة التي لا يوجد فيها النمط الذي نبحث عنه. في هذه الحالة نعيد السلسلة الواردة نفسها.

```typescript
type DropChar<S, C extends string> = S extends `${infer L}${C}${infer R}`
  ? DropChar<`${L}${R}`, C>
  : S;
```

## المراجع

- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/2/template-literal-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)

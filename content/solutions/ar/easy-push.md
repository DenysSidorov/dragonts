---
id: 3057
title: Push
lang: ar
level: easy
tags: array
origin: ghaiklor
---

## التحدي

نفّذ النسخة العامة من `Array.push`

على سبيل المثال:

```typescript
type Result = Push<[1, 2], '3'> // [1, 2, '3']
```

## الحل

هذا سهل حقًا. لتنفيذ نوع يضيف عنصرًا إلى مصفوفة علينا فعل شيئين. الأول هو أخذ كل عناصر المصفوفة، والثاني هو إضافة عنصر آخر إليها.

للحصول على كل عناصر المصفوفة يمكننا استخدام أنواع tuple المتغيرة. لنُعِد إذًا مصفوفة بالعناصر نفسها من النوع المدخل `T`:

```typescript
type Push<T, U> = [...T];
```

نحصل على خطأ الترجمة “A rest element type must be an array type”. ومعناه أننا لا نستطيع استخدام أنواع tuple المتغيرة على نوع لا يشبه المصفوفة. لنضف إذًا قيدًا عامًا يوضح أننا نتعامل مع المصفوفات فقط:

```typescript
type Push<T extends unknown[], U> = [...T];
```

لدينا الآن نسخة من المصفوفة الواردة في معامل النوع `T`. ولم يبقَ إلا إضافة العنصر من `U`:

```typescript
type Push<T extends unknown[], U> = [...T, U];
```

وهكذا نفذنا عملية push في نظام الأنواع.

## المراجع

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)

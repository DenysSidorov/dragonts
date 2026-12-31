---
id: 15
title: Last of Array
lang: ar
level: medium
tags: array
origin: ghaiklor
---

## التحدي

> يُنصح باستخدام TypeScript 4.0 في هذا التحدي

نفّذ نوعًا عامًا `Last<T>` يأخذ مصفوفة `T` ويعيد عنصرها الأخير.

على سبيل المثال

```ts
type arr1 = ['a', 'b', 'c']
type arr2 = [3, 2, 1]

type tail1 = Last<arr1> // expected to be 'c'
type tail2 = Last<arr2> // expected to be 1
```

## الحل

عندما تريد الحصول على العنصر الأخير من المصفوفة عليك أن تبدأ بأخذ كل العناصر من الرأس حتى تجد العنصر الأخير. وهذا تلميح لاستخدام [أنواع tuple المتغيرة](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)؛ فلدينا مصفوفة وعلينا العمل مع عناصرها.

بمعرفة أنواع tuple المتغيرة يصبح الحل واضحًا تمامًا. علينا أخذ أي شيء من الرأس ثم العنصر الأخير. وبالجمع مع [استنتاج الأنواع في الأنواع الشرطية](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types) يسهل استنتاج نوع العنصر الأخير:

```ts
type Last<T extends any[]> = T extends [...infer X, infer L] ? L : never;
```

## المراجع

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)

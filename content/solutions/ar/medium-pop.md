---
id: 16
title: Pop
lang: ar
level: medium
tags: array
origin: ghaiklor
---

## التحدي

> يُنصح باستخدام TypeScript 4.0 في هذا التحدي

نفّذ نوعًا عامًا `Pop<T>` يأخذ مصفوفة `T` ويعيد مصفوفة بدون عنصرها الأخير.

على سبيل المثال

```ts
type arr1 = ['a', 'b', 'c', 'd']
type arr2 = [3, 2, 1]

type re1 = Pop<arr1> // expected to be ['a', 'b', 'c']
type re2 = Pop<arr2> // expected to be [3, 2]
```

**إضافة**: هل يمكنك أيضًا تنفيذ `Shift` و `Push` و `Unshift` بالطريقة نفسها؟

## الحل

علينا تقسيم المصفوفة إلى جزأين: كل شيء من الرأس حتى العنصر الأخير، والعنصر الأخير نفسه. بعد ذلك يمكننا التخلص من العنصر الأخير وإعادة الجزء الآخر.

لتحقيق ذلك يمكننا استخدام [أنواع tuple المتغيرة](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types). وبجمعها مع [استنتاج الأنواع في الأنواع الشرطية](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types) يمكننا استنتاج الأجزاء اللازمة:

```ts
type Pop<T extends any[]> = T extends [...infer H, infer T] ? H : never;
```

إذا كان `T` قابلًا للإسناد إلى نوع المصفوفة التي يمكن تقسيمها إلى جزأين فإننا نعيد كل شيء ما عدا الأخير، وإلا نعيد `never`.

## المراجع

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)

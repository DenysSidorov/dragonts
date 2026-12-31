---
id: 14
title: First of Array
lang: ar
level: easy
tags: array
origin: ghaiklor
---

## التحدي

نفّذ نوعًا عامًا `First<T>` يأخذ مصفوفة `T` ويعيد نوع عنصرها الأول.

على سبيل المثال:

```ts
type arr1 = ['a', 'b', 'c']
type arr2 = [3, 2, 1]

type head1 = First<arr1> // expected to be 'a'
type head2 = First<arr2> // expected to be 3
```

## الحل

أول ما يخطر بالبال هو استخدام أنواع البحث (lookup) وكتابة `T[0]` ببساطة:

```ts
type First<T extends any[]> = T[0];
```

لكن هناك حالة حدّية علينا معالجتها. إذا مررنا مصفوفة فارغة فلن ينجح `T[0]` لأنه لا يوجد عنصر.

لذلك، قبل الوصول إلى العنصر الأول في المصفوفة، علينا التحقق من أنها ليست فارغة. ولفعل ذلك يمكننا استخدام [الأنواع الشرطية](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html) في TypeScript.

فكرتها مباشرة. إذا أمكن إسناد النوع إلى نوع الشرط فسندخل فرع “الصحة”، وإلا فسنسلك مسار “الخطأ”.

سنتحقق مما إذا كانت المصفوفة فارغة، فإن كانت كذلك لا نعيد شيئًا، وإلا نعيد عنصرها الأول:

```ts
type First<T extends any[]> = T extends [] ? never : T[0];
```

## المراجع

- [Indexed Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)

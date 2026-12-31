---
id: 43
title: Exclude
lang: ar
level: easy
tags: built-in
origin: ghaiklor
---

## التحدي

نفّذ النوع المدمج `Exclude<T, U>`

> استبعد من `T` الأنواع التي يمكن إسنادها إلى `U`

على سبيل المثال:

```ts
type Result = MyExclude<'a' | 'b' | 'c', 'a'> // 'b' | 'c'
```

## الحل

المهم أن تعرفه هنا هو أن الأنواع الشرطية في TypeScript [توزيعية (distributive)](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#distributive-conditional-types).

لذلك عندما تكتب `T extends U` ويكون `T` اتحادًا، فإن ما يحدث فعليًا هو أن TypeScript يمر على الاتحاد `T` ويطبق الشرط على كل عنصر.

ولهذا فالحل مباشر جدًا. نتحقق من أن `T` قابل للإسناد إلى `U`، فإن كان كذلك نتجاوزه:

```ts
type MyExclude<T, U> = T extends U ? never : T;
```

## المراجع

- [Distributive Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#distributive-conditional-types)

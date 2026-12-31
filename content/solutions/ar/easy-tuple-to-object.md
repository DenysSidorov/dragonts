---
id: 11
title: Tuple to Object
lang: ar
level: easy
tags: tuple
origin: ghaiklor
---

## التحدي

لديك مصفوفة، حوّلها إلى نوع كائن. يجب أن تكون المفاتيح والقيم من المصفوفة المعطاة.

على سبيل المثال:

```ts
const tuple = ['tesla', 'model 3', 'model X', 'model Y'] as const

type result = TupleToObject<typeof tuple> // expected { 'tesla': 'tesla', 'model 3': 'model 3', 'model X': 'model X', 'model Y': 'model Y'}
```

## الحل

علينا أخذ كل القيم من المصفوفة وجعلها مفاتيح وقيمًا في الكائن الجديد.

هذا سهل باستخدام الأنواع المفهرسة. يمكننا الحصول على القيم من المصفوفة عبر `T[number]`. وبمساعدة أنواع mapped يمكننا المرور على تلك القيم في `T[number]` وإعادة نوع جديد يكون فيه المفتاح والقيمة هما نوع `T[number]`:

```ts
type TupleToObject<T extends readonly PropertyKey[]> = { [K in T[number]]: K };
```

## المراجع

- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Indexed Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)

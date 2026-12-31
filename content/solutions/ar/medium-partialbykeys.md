---
id: 2757
title: PartialByKeys
lang: ar
level: medium
tags: object-keys union
origin: ghaiklor
---

## التحدي

نفّذ نوعًا عامًا `PartialByKeys<T, K>` يأخذ وسيطي نوع `T` و `K`.

يحدد `K` مجموعة خصائص `T` التي يجب جعلها اختيارية. عند عدم توفير `K` يجب جعل كل الخصائص اختيارية كما في `Partial<T>` العادي.

على سبيل المثال

```typescript
interface User {
  name: string
  age: number
  address: string
}

type UserPartialName = PartialByKeys<User, 'name'> // { name?:string; age:number; address:string }
```

## الحل

حسنًا، لنقسّم التحدي إلى ثلاثة أجزاء.

- الحصول على كل خصائص `T` الموجودة في `K` وجعلها اختيارية.
- الحصول على كل خصائص `T` غير الموجودة في `K` والإبقاء عليها كما هي.
- دمج النوعين أعلاه للحصول على الجواب.

حسنًا، كيف نبني نوعًا باختيار كل الخصائص من `T` ما عدا `K`؟

خمّنت بشكل صحيح. يمكننا استخدام النوع المساعد `Omit` الذي يوفره TypeScript أو إنشاء نوع Omit مساعد خاص بنا.

```typescript
type MyOmit<F, S> = { [P in keyof F as P extends S ? never : P]: F[P] };
type EverythingFromTExceptK<T, K> = MyOmit<T, K>;
```

والآن لنأخذ كل الخصائص من `K` الموجودة في `T` ونجعلها اختيارية. ويمكن فعل ذلك باستخدام [نوع mapped](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html).

```typescript
type OptionalProperties<T, K> = {
  [P in keyof T as P extends K ? P : never]?: T[P];
};
```

رائع، أليس كذلك؟ لدينا الآن جزآ الحل، فلندمجهما.

```typescript
type PartialByKeys<T, K = keyof T> = OptionalProperties<T, K> &
  EverythingFromTExceptK<T, K>;
```

لاحظ أن هذا ما زال لا يحل المسألة. إذا نظرت بدقة إلى النوع المولَّد فستجد أن `PartialByKeys` يولّد `{...properties} & {...some other properties}`. لذلك علينا دمج النوعين في نوع واحد للحصول على الجواب النهائي.

```typescript
type MyMerge<T> = { [P in keyof T]: T[P] };
type PartialByKeys<T, K = keyof T> = MyMerge<
  OptionalProperties<T, K> & EverythingFromTExceptK<T, K>
>;
```

## المراجع

- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)

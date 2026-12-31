---
id: 2759
title: RequiredByKeys
lang: ar
level: medium
tags: object-keys
origin: ghaiklor
---

## التحدي

نفّذ نوعًا عامًا `RequiredByKeys<T,  K>` يأخذ وسيطي نوع `T` و `K`.

يحدد `K` مجموعة خصائص `T` التي يجب جعلها مطلوبة. عند عدم توفير `K` يجب جعل كل الخصائص مطلوبة كما في `Required<T>` العادي.

على سبيل المثال

```typescript
interface User {
  name?: string
  age?: number
  address?: string
}

type UserRequiredName = RequiredByKeys<User, 'name'> // { name: string; age?: number; address?: string }

```

## الحل

يقول التحدي إن علينا جعل كل الخصائص الموجودة في `K` مطلوبة. فلنأخذ أولًا كل هذه الخصائص.

```ts
type RequiredProperties<T, K> = {
  [P in keyof T as P extends K ? P : never]-?: T[P];
};
```

لاحظ كيف استخدمنا `-?` أعلاه. تُسمى هذه [Mapping Modifier](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html#mapping-modifiers). وهي تخبر TypeScript بأننا لا نريد المُعدِّل الاختياري `?` على أي خاصية.

بعد أن حصلنا على الخصائص **المطلوبة**، لنأخذ كل الخصائص التي لا يجب أن نلمسها. وهي الخصائص غير الموجودة في `K`.

```ts
type MyOmit<F, S> = { [P in keyof F as P extends S ? never : P]: F[P] };

type EverythingFromTExceptK<T, K> = MyOmit<T, K>;
```

لدينا الآن جزآ الحل، فلندمجهما في نوع واحد.

```ts
type MyMerge<T> = { [P in keyof T]: T[P] };

type RequiredByKeys<T, K = keyof T> = MyMerge<
  RequiredProperties<T, K> & EverythingFromTExceptK<T, K>
>;
```

## المراجع

- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Mapping Modifier](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html#mapping-modifiers)

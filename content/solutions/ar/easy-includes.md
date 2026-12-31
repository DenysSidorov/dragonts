---
id: 898
title: Includes
lang: ar
level: easy
tags: array
origin: ghaiklor
---

## التحدي

نفّذ دالة JavaScript المسماة `Array.includes` في نظام الأنواع. يأخذ النوع وسيطين. ويجب أن يكون الناتج قيمة منطقية `true` أو `false`.

على سبيل المثال:

```ts
type isPillarMen = Includes<['Kars', 'Esidisi', 'Wamuu', 'Santana'], 'Dio'> // expected to be `false`
```

## الحل

نبدأ بكتابة النوع الذي يقبل وسيطين: `T` (وهو tuple) و `U` (ما نبحث عنه).

```typescript
type Includes<T, U> = never;
```

قبل أن نبحث عن شيء في الـ tuple، من الأسهل أن “نحوّله” إلى اتحاد. ولفعل ذلك يمكننا استخدام الأنواع المفهرسة. عند الوصول إلى `T[number]` يعيد TypeScript اتحادًا لكل عناصر `T`. مثلًا، إذا كان لديك `T = [1, 2, 3]` فإن `T[number]` يعيد `1 | 2 | 3`.

```typescript
type Includes<T, U> = T[number];
```

لكن يظهر الخطأ “Type ‘number’ cannot be used to index type ‘T’”. والسبب أن `T` بلا قيد. علينا أن نخبر TypeScript بأن `T` مصفوفة.

```typescript
type Includes<T extends unknown[], U> = T[number];
```

لدينا الآن اتحاد العناصر. فكيف نتحقق من وجود عنصر في الاتحاد؟ يمكننا استخدام `extends` لنعرف هل `U` موجود في `T[number]`، فإن كان كذلك نعيد true.

```typescript
type Includes<T extends unknown[], U> = U extends T[number] ? true : false;
```

## المراجع

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Generic Constraints](https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-constraints)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Index Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)

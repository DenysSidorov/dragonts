---
id: 1042
title: IsNever
lang: ar
level: medium
tags: union utils
origin: ghaiklor
---

## التحدي

نفّذ النوع IsNever الذي يأخذ نوعًا مدخلًا `T`. إذا كان النوع ينتهي إلى `never` فأعد `true`، وإلا فأعد `false`.

على سبيل المثال:

```ts
type A = IsNever<never> // expected to be true
type B = IsNever<undefined> // expected to be false
type C = IsNever<null> // expected to be false
type D = IsNever<[]> // expected to be false
type E = IsNever<number> // expected to be false
```

## الحل

أوضح حل هنا هو التحقق من أن النوع قابل للإسناد إلى `never` بمساعدة الأنواع الشرطية. إذا استطعنا إسناد النوع `T` إلى `never` نعيد `true`، وإلا نعيد `false`.

```typescript
type IsNever<T> = T extends never ? true : false;
```

للأسف لا ننجح في اختبار `never` نفسه. لماذا؟

تصبح `extends` توزيعية عندما يكون في جهتها اليسرى نوع عام ويُمرَّر اتحاد إليه. أما `never` فهو الاتحاد الفارغ، لذلك عندما يُمرَّر `never` _عبر نوع عام_ لا يُوزَّع شيء على الجهة اليمنى من `extends`، فينتهي كل شيء إلى `never`، أي الاتحاد الفارغ.

لتجنب هذا التوزيع يمكننا إحاطة جانبي `extends` بأقواس مربعة. بهذه الطريقة لا تحتوي الجهة اليسرى من `extends` على النوع العام نفسه، بل على tuple يتضمن النوع العام.

```typescript
type IsNever<T> = [T] extends [never] ? true : false;
```

سواء سميت هذا حيلة أو خدعة أو حلًا حقيقيًا، فإنه يجعل الاختبار ينجح ويعطينا نوعًا عامًا يعمل على التحقق من أن النوع هو `never`.

## المراجع

- [never type](https://www.typescriptlang.org/docs/handbook/2/narrowing.html#the-never-type)
- [Never is the empty union](https://github.com/microsoft/TypeScript/issues/31751#issuecomment-498526919)
- [Distributive Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#distributive-conditional-types)
- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)

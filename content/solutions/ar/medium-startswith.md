---
id: 2688
title: StartsWith
lang: ar
level: medium
tags: template-literal
origin: ghaiklor
---

## التحدي

نفّذ `StartsWith<T, U>` الذي يأخذ نوعي سلسلة محددين ويخبر هل يبدأ `T` بـ `U`

على سبيل المثال

```typescript
type a = StartsWith<'abc', 'ac'> // expected to be false
type b = StartsWith<'abc', 'ab'> // expected to be true
type c = StartsWith<'abc', 'abcd'> // expected to be false
```

## الحل

بمعرفة أنواع القوالب الحرفية في TypeScript يصبح الحل واضحًا تمامًا. لنبدأ بالنوع الأولي الذي يحتوي على النوع `any`:

```typescript
type StartsWith<T, U> = any;
```

علينا التحقق مما إذا كان معامل النوع المدخل `T` يبدأ بالسلسلة الحرفية `U`. سأبسّط الأمر أكثر وأتحقق أولًا مما إذا كان `T` هو `U` باستخدام الأنواع الشرطية:

```typescript
type StartsWith<T, U> = T extends `${U}` ? never : never;
```

إذا كان معامل النوع المدخل `T` مطابقًا لمعامل النوع `U` فسندخل فرع الصحة من النوع الشرطي. لكننا لا نحتاج إلى أن يكونا متساويين. علينا التحقق مما إذا كان يبدأ بـ `U`. بعبارة أخرى، لا يهمنا إن كان هناك شيء بعد `U` في النوع الحرفي. لذلك نستخدم النوع `any` هناك:

```typescript
type StartsWith<T, U> = T extends `${U}${any}` ? never : never;
```

إذا طابق النوع `T` نمط السلسلة التي تبدأ بـ `U` فأعد النوع الحرفي `true`. وإلا فأعد `false`:

```typescript
type StartsWith<T, U> = T extends `${U}${any}` ? true : false;
```

نجحت كل الاختبارات، لكننا ما زلنا نحصل على خطأ الترجمة “Type ‘U’ is not assignable to type ‘string | number | bigint | boolean | null | undefined’.“. وذلك لأننا لم نضف قيدًا على النوع العام يوضح أن `U` سلسلة. لنضفه:

```typescript
type StartsWith<T, U extends string> = T extends `${U}${any}` ? true : false;
```

## المراجع

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Generic Constraints](https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-constraints)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/2/template-literal-types.html)

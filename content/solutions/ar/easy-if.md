---
id: 268
title: If
lang: ar
level: easy
tags: utils
origin: ghaiklor
---

## التحدي

نفّذ النوع المساعد `If<C, T, F>` الذي يقبل الشرط `C` والقيمة `T` عند الصحة والقيمة `F` عند الخطأ. يُتوقع أن يكون `C` إما `true` أو `false`، أما `T` و `F` فيمكن أن يكونا أي نوع.

على سبيل المثال:

```ts
type A = If<true, 'a', 'b'>  // expected to be 'a'
type B = If<false, 'a', 'b'> // expected to be 'b'
```

## الحل

إذا لم تكن متأكدًا متى تستخدم [الأنواع الشرطية](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html) في TypeScript فالجواب: عندما تحتاج إلى جملة “if” على الأنواع. وهذا بالضبط ما علينا فعله هنا.

إذا كان نوع الشرط يساوي `true` فعلينا أخذ فرع “الصحة”، وإلا ففرع “الخطأ”:

```ts
type If<C, T, F> = C extends true ? T : F;
```

بهذه الطريقة سنحصل على خطأ ترجمة، لأننا نحاول إسناد `C` إلى نوع منطقي دون وجود قيد صريح. لنصلح ذلك بإضافة `extends boolean` إلى معامل النوع `C`:

```ts
type If<C extends boolean, T, F> = C extends true ? T : F;
```

## المراجع

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)

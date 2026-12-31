---
id: 25170
title: Replace First
lang: ar
level: medium
tags: infer array
origin: ghaiklor
---

## التحدي

نفّذ النوع ReplaceFirst<T, S, R> الذي يستبدل أول ظهور لـ S في الـ tuple المسمى T بـ R. إذا لم يوجد S كهذا في T فيجب أن تكون النتيجة T.

## الحل

هذا تحدٍّ ممتع. دعني أشرحه خطوة بخطوة.

أولًا نقسّم `T` لنستنتج العنصر الأول في القائمة والباقي، ونتحقق من أنه `extends` ما نريد استبداله، وهو `S`. إذا وجدنا العنصر المطلوب في بداية القائمة نسميه `First` ونعيد `[First, ...Rest]`.

```typescript
type ReplaceFirst<T extends readonly unknown[], S, R> =
  T extends [infer FI, ...infer Rest] ?
     FI extends S ? [R, ...Rest] : T
```

يستبدل هذا الحل التطابق الأول، لكن ماذا لو كان العنصر المطلوب في الوسط أو في النهاية؟ في هذه الحالة علينا المرور ذاتيًا على كل عنصر. إذا لم نجد العنصر في البداية فإننا نذهب إلى الفرع الثاني ونجري استدعاءً ذاتيًا نمرر فيه `Rest, S, R` إلى `ReplaceFirst`، فنفحص كل عنصر حتى نجد تطابقًا.

```typescript
type ReplaceFirst<T extends readonly unknown[], S, R> = T extends [
  infer FI,
  ...infer Rest,
]
  ? FI extends S
    ? [R, ...Rest]
    : [FI, ...ReplaceFirst<Rest, S, R>]
  : T;
```

## المراجع

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)

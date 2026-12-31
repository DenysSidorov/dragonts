---
id: 3060
title: Unshift
lang: ar
level: easy
tags: array
origin: ghaiklor
---

## التحدي

نفّذ نسخة الأنواع من `Array.unshift`

على سبيل المثال:

```typescript
type Result = Unshift<[1, 2], 0> // [0, 1, 2]
```

## الحل

هناك تشابه كبير مع [تحدي Push](./easy-push.md). هناك استخدمنا أنواع tuple المتغيرة للحصول على كل عناصر المصفوفة.

وهنا نفعل الشيء نفسه تقريبًا لكن بترتيب مختلف. لنأخذ أولًا كل عناصر المصفوفة الواردة:

```typescript
type Unshift<T, U> = [...T];
```

مع هذا الكود نحصل على خطأ الترجمة “A rest element type must be an array type”. لنصلحه بإضافة قيد على معامل النوع:

```typescript
type Unshift<T extends unknown[], U> = [...T];
```

لدينا الآن المصفوفة نفسها التي وردت. ولم يبقَ إلا إضافة عنصر إلى بداية الـ tuple. لنفعل ذلك:

```typescript
type Unshift<T extends unknown[], U> = [U, ...T];
```

وهكذا أنشأنا دالة “unshift” في نظام الأنواع!

## المراجع

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Generic Constraints](https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-constraints)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)

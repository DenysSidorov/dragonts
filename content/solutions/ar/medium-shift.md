---
id: 3062
title: Shift
lang: ar
level: medium
tags: array
origin: ghaiklor
---

## التحدي

نفّذ نسخة الأنواع من `Array.shift`

على سبيل المثال

```typescript
type Result = Shift<[3, 2, 1]> // [2, 1]
```

## الحل

تحدٍّ آخر علينا أن نعمل فيه مع tuple. يجب أن نفصل العنصر في بداية الـ tuple عن الجزء “الآخر”، أي الذيل. لنبدأ بالنوع الأولي:

```typescript
type Shift<T> = any;
```

للحصول على العنصر الأول من الـ tuple والباقي يمكننا استخدام الاستنتاج داخل النوع الشرطي:

```typescript
type Shift<T> = T extends [infer _, ...infer T] ? never : never;
```

اسم العنصر الأول هو `_` لأننا لا نهتم به. نحن نهتم بباقي الـ tuple، فهو بالضبط الـ tuple بعد shift. لذلك نعيده من فرع الصحة في النوع الشرطي:

```typescript
type Shift<T> = T extends [infer _, ...infer T] ? T : never;
```

في حال لم يطابق معامل النوع `T` نمط الرأس والذيل فأعد tuple فارغًا، لأنه لا يوجد شيء لإجراء shift عليه:

```typescript
type Shift<T> = T extends [infer _, ...infer T] ? T : [];
```

## المراجع

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)

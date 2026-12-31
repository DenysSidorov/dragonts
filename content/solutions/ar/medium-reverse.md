---
id: 3192
title: Reverse
lang: ar
level: medium
tags: tuple
origin: ghaiklor
---

## التحدي

نفّذ نسخة الأنواع من `Array.reverse`

على سبيل المثال:

```typescript
type a = Reverse<['a', 'b']> // ['b', 'a']
type b = Reverse<['a', 'b', 'c']> // ['c', 'b', 'a']
```

## الحل

عكس الـ tuple أسهل مما يبدو. عليك أخذ العنصر الأخير من الـ tuple ووضعه أولًا في tuple آخر. وبتنفيذ هذه العملية ذاتيًا نحصل في النهاية على الـ tuple المعكوس.

نبدأ بالنوع الأولي لنملأه بالتنفيذ لاحقًا:

```typescript
type Reverse<T> = any;
```

كما ذكرنا، علينا أخذ العنصر الأخير من الـ tuple والباقي. ولفعل ذلك طبّق الاستنتاج داخل النوع الشرطي:

```typescript
type Reverse<T> = T extends [...infer H, infer T] ? never : never;
```

لاحظ النشر الموجود في الجزء الأول من الـ tuple. بهذه البنية نقول “يا TypeScript، أعطنا الـ tuple كله دون العنصر الأخير، وأسند العنصر الأخير إلى معامل النوع `T`”. وبوجود العنصر الأخير من الـ tuple يمكننا إنشاء آخر ووضع `T` بداخله:

```typescript
type Reverse<T> = T extends [...infer H, infer T] ? [T] : never;
```

بذلك نحصل على العنصر الأخير في البداية. لكن علينا تطبيق العملية نفسها على العناصر الأخرى في الـ tuple. ويتحقق ذلك بسهولة باستدعاء `Reverse` ذاتيًا من جديد:

```typescript
type Reverse<T> = T extends [...infer H, infer T] ? [T, Reverse<H>] : never;
```

لكن استدعاء `Reverse` سيعطينا tuple داخل tuple، وكلما زاد عدد مرات الاستدعاء زاد العمق. ولا نريد ذلك. بل علينا الحصول على tuple بسيط. ويمكننا فعل ذلك بتطبيق عامل النشر على نتيجة النوع `Reverse` فنسطّحها:

```typescript
type Reverse<T> = T extends [...infer H, infer T] ? [T, ...Reverse<H>] : never;
```

وماذا لو لم يطابق معامل النوع `T` نمط الرأس والذيل؟ في هذه الحالة نعيد tuple فارغًا حتى لا نفسد النشر:

```typescript
type Reverse<T> = T extends [...infer H, infer T] ? [T, ...Reverse<H>] : [];
```

## المراجع

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)

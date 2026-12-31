---
id: 298
title: Length of String
lang: ar
level: medium
tags: template-literal
origin: ghaiklor
---

## التحدي

احسب طول السلسلة الحرفية، بسلوك يشبه `String#length`.

## الحل

جربت في البداية حلًا بسيطًا: الوصول إلى الخاصية `length` عبر نوع الفهرس. ظننت أن TypeScript قد يكون ذكيًا بما يكفي ليحصل على القيمة:

```typescript
type LengthOfString<S extends string> = S["length"];
```

للأسف لا. سيكون النوع المحسوب `number` لا نوع عدد حرفي. لذلك علينا التفكير في شيء آخر.

ماذا لو استنتجنا الحرف الأول والذيل من السلسلة بشكل ذاتي حتى لا يبقى حرف أول؟ بهذه الطريقة سيكون الاستدعاء الذاتي هو العدّاد. لنبدأ بكتابة نوع يستنتج الحرف الأول وذيل السلسلة:

```typescript
type LengthOfString<S extends string> = S extends `${infer C}${infer T}`
  ? never
  : never;
```

يُستنتج في معامل النوع `C` الحرف الأول من السلسلة وفي `T` الذيل. وباستدعاء النوع ذاتيًا مع الذيل سنتوقف في النهاية عند الحالة التي لا توجد فيها حروف:

```typescript
type LengthOfString<S extends string> = S extends `${infer C}${infer T}`
  ? LengthOfString<T>
  : never;
```

المشكلة أننا لا نعرف أين نحتفظ بالعدّاد. يمكننا بالطبع إضافة معامل نوع آخر يجمع العدد، لكن TypeScript لا يوفر أدوات للتعامل مع الأعداد في نظام الأنواع. كان سيكون رائعًا أن نضيف معامل نوع آخر ونزيد قيمته فحسب.

بدلًا من ذلك يمكننا جعل معامل النوع tuple من الحروف ومواصلة ملئه بالحرف الأول في كل استدعاء ذاتي:

```typescript
type LengthOfString<
  S extends string,
  A extends string[],
> = S extends `${infer C}${infer T}` ? LengthOfString<T, [C, ...A]> : never;
```

نحن “نحوّل” نوع السلسلة الحرفي إلى tuple من حروفه محفوظ في معامل النوع الجديد. وعندما نصل إلى الحالة التي لا توجد فيها حروف (الحالة الأساسية للاستدعاء الذاتي) نعيد طول الـ tuple فقط:

```typescript
type LengthOfString<
  S extends string,
  A extends string[],
> = S extends `${infer C}${infer T}`
  ? LengthOfString<T, [C, ...A]>
  : A["length"];
```

بإدخال معامل نوع آخر أفسدنا الاختبارات. لأن نوعنا يتطلب الآن معاملي نوع بدلًا من واحد. لنصلح ذلك بجعل معامل النوع الجديد tuple فارغًا افتراضيًا:

```typescript
type LengthOfString<
  S extends string,
  A extends string[] = [],
> = S extends `${infer C}${infer T}`
  ? LengthOfString<T, [C, ...A]>
  : A["length"];
```

## المراجع

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
- [Index Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)

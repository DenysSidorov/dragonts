---
id: 5140
title: Trunc
lang: ar
level: medium
tags: template-literal
origin: ghaiklor
---

## التحدي

نفّذ نسخة الأنواع من `Math.trunc` التي تأخذ سلسلة أو عددًا وتعيد الجزء الصحيح من العدد بحذف أي أرقام كسرية.

على سبيل المثال:

```typescript
type A = Trunc<12.34> // 12
```

## الحل

من السهل الحصول على الجزء الواقع قبل النقطة إذا كان العدد نفسه سلسلة نصية. عندها لا يبقى إلا تقسيم السلسلة عند النقطة وأخذ الجزء الأول.

بفضل أنواع القوالب الحرفية في TypeScript يسهل فعل ذلك. سنبدأ أولًا بالنوع الأولي الذي علينا تنفيذه:

```typescript
type Trunc<T> = any;
```

لدينا معامل نوع واحد يقبل العدد نفسه. وكما ناقشنا، يسهل الحصول على الجزء الأول بتقسيم السلسلة، لذلك علينا تحويل العدد إلى سلسلة:

```typescript
type Trunc<T> = `${T}`;
```

نحصل على الخطأ “Type 'T' is not assignable to type 'string | number | bigint | boolean | null | undefined”. ولإصلاح ذلك سنضيف قيدًا عامًا على معامل النوع `T` لنقيّد المدخل بالأعداد والسلاسل:

```typescript
type Trunc<T extends number | string> = `${T}`;
```

لدينا الآن تمثيل نصي لعددنا. بعد ذلك يمكننا استخدام نوع شرطي للتحقق من وجود نقطة في السلسلة. فإن وُجدت نستنتج الأجزاء:

```typescript
type Trunc<T extends number | string> = `${T}` extends `${infer R}.${infer _}`
  ? never
  : never;
```

بهذا الفحص يمكننا التمييز بين الحالة التي توجد فيها نقطة والحالة التي لا توجد فيها.

عندما توجد النقطة نحصل على الجزء الذي قبلها في معامل النوع `R` ويمكننا إعادته متجاهلين الجزء الذي بعد النقطة:

```typescript
type Trunc<T extends number | string> = `${T}` extends `${infer R}.${infer _}`
  ? R
  : never;
```

لكن ماذا نعيد عندما لا توجد نقطة في السلسلة؟ معناه أنه لا يوجد شيء لقصّه، لذلك نعيد النوع المدخل دون تغيير:

```typescript
type Trunc<T extends number | string> = `${T}` extends `${infer R}.${infer _}`
  ? R
  : `${T}`;
```

بهذه الطريقة يجتاز هذا التنفيذ كل الاختبارات وقت كتابة الحل!

## المراجع

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Generic Constraints](https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-constraints)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/2/template-literal-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)

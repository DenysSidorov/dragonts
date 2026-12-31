---
id: 3312
title: Parameters
lang: ar
level: easy
tags: infer tuple built-in
origin: ghaiklor
---

## التحدي

نفّذ النوع العام المدمج Parameters<T> دون استخدامه.

على سبيل المثال:

```ts
const foo = (arg1: string, arg2: number): void => {}

type FunctionParamsType = MyParameters<typeof foo> // [arg1: string, arg2: number]
```

## الحل

يتطلب هذا التحدي الحصول على جزء من المعلومات عن الدالة، وبتحديد أكثر: معاملات الدالة. لنبدأ بتعريف نوع يقبل نوعًا عامًا `T` سنستخدمه للحصول على المعاملات:

```typescript
type MyParameters<T> = any;
```

والآن، ما الطريقة الصحيحة “للحصول على نوع لا نعرفه بعد”؟ باستخدام الاستنتاج! لكن قبل استخدامه لنبدأ بنوع شرطي بسيط يطابق دالة:

```typescript
type MyParameters<T> = T extends (...args: any[]) => any ? never : never;
```

نتحقق هنا مما إذا كان النوع `T` يطابق دالة بأي وسائط وأي نوع إرجاع. والآن يمكننا وضع الاستنتاج مكان `any[]` في قائمة المعاملات:

```typescript
type MyParameters<T> = T extends (...args: infer P) => any ? never : never;
```

بهذه الطريقة يستنتج مترجم TypeScript قائمة معاملات الدالة ويسندها إلى النوع `P`. ولم يبقَ إلا إعادة النوع من الفرع:

```typescript
type MyParameters<T> = T extends (...args: infer P) => any ? P : never;
```

## المراجع

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)

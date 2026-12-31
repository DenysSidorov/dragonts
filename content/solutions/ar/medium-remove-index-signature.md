---
id: 1367
title: Remove Index Signature
lang: ar
level: medium
tags: object-keys
origin: ghaiklor
---

## التحدي

نفّذ `RemoveIndexSignature<T>` الذي يستبعد توقيع الفهرس من أنواع الكائنات.

على سبيل المثال:

```ts
type Foo = {
  [key: string]: any
  foo(): void
}

type A = RemoveIndexSignature<Foo> // expected { foo(): void }
```

## الحل

سنتعامل هنا مع الكائنات. أراهن أننا سنستخدم أنواع mapped لاحقًا. لكن قبل ذلك لنحلل المسألة ونعرف ما نحتاج إليه.

يُطلب منا استبعاد توقيعات الفهرس من نوع الكائن. كيف تُمثَّل؟ يمكننا إلقاء نظرة باستخدام العامل `keyof`.

مثلًا، بوجود نوع اسمه “Bar” واستدعاء `keyof` عليه نحصل على:

```typescript
type Bar = { [key: number]: any; bar(): void }; // number | “bar”
```

من المثير للاهتمام أن المفاتيح المعروفة في الكائن تُمثَّل كأنواع سلاسل حرفية. أما توقيعات الفهرس فتُمثَّل كأنواع عامة مثل `number` أو `string`.

قادني ذلك إلى فكرة أن علينا استبعاد المفاتيح التي ليست أنواعًا حرفية. لكن كيف نتحقق من أن النوع حرفي؟ يمكننا الاستفادة من خاصية المجموعات والتحقق من أن مجموعة ما هي مجموعة جزئية من أخرى. مثلًا، النوع الحرفي “foo” يوسّع string لكن العكس غير صحيح، لأن “foo” أضيق من أن يغطي كل string.

```typescript
"foo" extends string // true
string extends "foo" // false
```

لنستخدم هذه الخاصية وننفذ نوعًا يستبعد string و number ويترك الأنواع الحرفية فقط. أولًا، لنتحقق من حالة `string`:

```typescript
type TypeLiteralOnly<T> = string extends T ? never : never;
```

إذا كان `T` هو `string` يصبح هذا الشرط `true`. ماذا نفعل إذا كان لدينا `string`؟ نتجاوزه بإعادة النوع `never`. وإلا نجري الفحص نفسه للنوع `number`:

```typescript
type TypeLiteralOnly<T> = string extends T
  ? never
  : number extends T
  ? never
  : never;
```

وماذا لو لم يكن `T` من النوع `string` ولا `number`؟ معناه أن لدينا نوعًا حرفيًا فنعيده:

```typescript
type TypeLiteralOnly<T> = string extends T
  ? never
  : number extends T
  ? never
  : T;
```

لدينا الآن غلاف يستبعد توقيعات الفهرس ولا يعيد إلا الأنواع الحرفية. كيف نطبقه على كل مفتاح؟ باستخدام أنواع mapped!

لنصنع أولًا نسخة من النوع:

```typescript
type RemoveIndexSignature<T> = { [P in keyof T]: T[P] };
```

وأثناء المرور على المفاتيح يمكننا إعادة تعيينها بغلافنا. لنضف استدعاء `TypeLiteralOnly` على كل مفتاح:

```typescript
type RemoveIndexSignature<T> = { [P in keyof T as TypeLiteralOnly<P>]: T[P] };
```

هكذا، بالمرور على المفاتيح نرشّح توقيعات الفهرس ولا تبقى إلا الأنواع الحرفية.

```typescript
type TypeLiteralOnly<T> = string extends T
  ? never
  : number extends T
  ? never
  : T;
type RemoveIndexSignature<T> = { [P in keyof T as TypeLiteralOnly<P>]: T[P] };
```

## المراجع

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Key remapping via as](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html#key-remapping-via-as)

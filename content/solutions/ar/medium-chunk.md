---
id: 4499
title: Chunk
lang: ar
level: medium
tags: tuple
origin: ghaiklor
---

## التحدي

هل تعرف `lodash`؟ `Chunk` دالة مفيدة جدًا فيه، فلننفذها الآن. يقبل `Chunk<T, N>` معاملي نوع مطلوبين: يجب أن يكون `T` من نوع `tuple` وأن يكون `N` من نوع `عدد صحيح >=1`

```ts
type exp1 = Chunk<[1, 2, 3], 2> // expected to be [[1, 2], [3]]
type exp2 = Chunk<[1, 2, 3], 4> // expected to be [[1, 2, 3]]
type exp3 = Chunk<[1, 2, 3], 1> // expected to be [[1], [2], [3]]
```

## الحل

كان هذا التحدي صعبًا عليّ. لكنني وصلت في النهاية إلى حل سهل الفهم في رأيي. نبدأ بنوع أولي يصرّح بالعقد:

```typescript
type Chunk<T, N> = any;
```

بما أن علينا تجميع أجزاء الـ tuple، فمن المعقول أن يكون لدينا معامل نوع اختياري `A` يجمع جزءًا بحجم `N`. وافتراضيًا سيكون معامل النوع `A` عبارة عن tuple فارغ:

```typescript
type Chunk<T, N, A extends unknown[] = []> = any;
```

بوجود مُجمِّع فارغ لاستخدامه في الجزء المؤقت، يمكننا البدء بتقسيم `T` إلى أجزاء. وهي العنصر الأول من الـ tuple والباقي:

```typescript
type Chunk<T, N, A extends unknown[] = []> = T extends [infer H, ...infer T]
  ? never
  : never;
```

وبوجود أجزاء الـ tuple المسمى `T` يمكننا التحقق من أن حجم المُجمِّع هو المطلوب. ولتحقيق ذلك نستعلم عن الخاصية `length` في نوعه. وهذا يعمل لأن لدينا قيدًا عامًا على معامل النوع `A` يقول إنه tuple.

```typescript
type Chunk<T, N, A extends unknown[] = []> = T extends [infer H, ...infer T]
  ? A["length"] extends N
    ? never
    : never
  : never;
```

إذا كان المُجمِّع فارغًا أو لا يحتوي على عناصر كافية، فعلينا الاستمرار في تقطيع `T` حتى يصل المُجمِّع إلى الحجم المطلوب. ولفعل ذلك نستمر في استدعاء النوع `Chunk` ذاتيًا مع مُجمِّع جديد. نمرر في هذا المُجمِّع `A` السابق والعنصر `H` من `T`:

```typescript
type Chunk<T, N, A extends unknown[] = []> = T extends [infer H, ...infer T]
  ? A["length"] extends N
    ? never
    : Chunk<T, N, [...A, H]>
  : never;
```

يستمر الاستدعاء الذاتي حتى نصل إلى حالة يكون فيها حجم المُجمِّع هو `N` المطلوب. وهي بالضبط الحالة التي يحتوي فيها المُجمِّع `A` على كل العناصر بالحجم الصحيح. وهذا أول جزء علينا تخزينه في النتيجة. لذلك نعيد tuple جديدًا فيه المُجمِّع:

```typescript
type Chunk<T, N, A extends unknown[] = []> = T extends [infer H, ...infer T]
  ? A["length"] extends N
    ? [A]
    : Chunk<T, N, [...A, H]>
  : never;
```

بفعل ذلك نتجاهل بقية الـ tuple المسمى `T`. لذلك علينا إضافة استدعاء ذاتي آخر إلى النتيجة `[A]` يمسح المُجمِّع ويبدأ العملية نفسها من جديد:

```typescript
type Chunk<T, N, A extends unknown[] = []> = T extends [infer H, ...infer T]
  ? A["length"] extends N
    ? [A, Chunk<T, N>]
    : Chunk<T, N, [...A, H]>
  : never;
```

يستمر هذا السحر الذاتي حتى نصل إلى حالة لا يبقى فيها عناصر في الـ tuple المسمى `T`. عندها نعيد ما بقي في المُجمِّع. والسبب أننا قد نصل إلى حالة يكون فيها حجم المُجمِّع أقل من `N`. وعدم إعادة المُجمِّع في هذه الحالة يعني فقدان العناصر.

```typescript
type Chunk<T, N, A extends unknown[] = []> = T extends [infer H, ...infer T]
  ? A["length"] extends N
    ? [A, Chunk<T, N>]
    : Chunk<T, N, [...A, H]>
  : [A];
```

هناك أيضًا حالة أخرى نفقد فيها العنصر `H`. وهي الحالة التي وصل فيها المُجمِّع إلى الحجم المطلوب لكن العنصر المستنتج `H` أُهمل. تفقد أجزاؤنا بعض العناصر، وهذا غير صحيح. ولإصلاح ذلك يجب ألا ننسى العنصر `H` عندما يكون لدينا مُجمِّع بحجم `N`:

```typescript
type Chunk<T, N, A extends unknown[] = []> = T extends [infer H, ...infer T]
  ? A["length"] extends N
    ? [A, Chunk<[H, ...T], N>]
    : Chunk<T, N, [...A, H]>
  : [A];
```

يعالج هذا الحل بعض الحالات، وهذا رائع. لكن استدعاء النوع `Chunk` ذاتيًا يعيد tuple داخل tuple داخل tuple (بسبب الاستدعاءات الذاتية). ولتجاوز ذلك نضيف نشرًا إلى `Chunk<[H, ...T], N>`:

```typescript
type Chunk<T, N, A extends unknown[] = []> = T extends [infer H, ...infer T]
  ? A["length"] extends N
    ? [A, ...Chunk<[H, ...T], N>]
    : Chunk<T, N, [...A, H]>
  : [A];
```

نجحت كل الاختبارات! مرحى... ما عدا حالة حدّية مع tuple فارغ. وهي مجرد حالة حدّية يمكننا إضافة نوع شرطي للتحقق منها. إذا تبيّن أن المُجمِّع فارغ في الحالة الأساسية نعيد tuple فارغًا. وإلا نعيد المُجمِّع كما كنا نفعل:

```typescript
type Chunk<T, N, A extends unknown[] = []> = T extends [infer H, ...infer T]
  ? A["length"] extends N
    ? [A, ...Chunk<[H, ...T], N>]
    : Chunk<T, N, [...A, H]>
  : A[number] extends never
  ? []
  : [A];
```

هذا كل ما نحتاج إليه لتنفيذ الدالة `.chunk()` من lodash في نظام الأنواع!

## المراجع

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Generic Constraints](https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-constraints)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
- [Indexed Access Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)

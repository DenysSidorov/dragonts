---
id: 189
title: Awaited
lang: ar
level: easy
tags: promise
origin: ghaiklor
---

## التحدي

إذا كان لدينا نوع مغلَّف مثل Promise، فكيف نحصل على النوع الموجود داخله؟

على سبيل المثال: إذا كان لدينا `Promise<ExampleType>` فكيف نحصل على ExampleType؟

```ts
type ExampleType = Promise<string>

type Result = MyAwaited<ExampleType> // string
```

> هذا السؤال منقول من [المقال الأصلي](https://dev.to/macsikora/advanced-typescript-exercises-question-1-45k4) للكاتب [@maciejsikora](https://github.com/maciejsikora)

## الحل

تحدٍّ ممتع حقًا، يتطلب معرفة ميزة في TypeScript لا تنال، في رأيي، ما تستحقه من تقدير.

لكن قبل أن أوضح ما أقصده، لنحلل التحدي. يطلب منا المؤلف فكّ غلاف النوع. ما معنى ذلك؟ فكّ الغلاف هو استخراج النوع الداخلي من نوع آخر.

سأوضح بمثال. إذا كان لديك النوع `Promise<string>` فإن فكّ غلاف `Promise` يعطي النوع `string`. حصلنا على النوع الداخلي من النوع الخارجي.

لاحظ أن عليك أيضًا فكّ غلاف النوع بشكل ذاتي متكرر. مثلًا، إذا كان النوع `Promise<Promise<string>>` فيجب أن تعيد النوع `string`.

والآن إلى التحدي. سأبدأ بأبسط حالة. إذا تلقى النوع `Awaited` القيمة `Promise<string>` فعلينا إعادة `string`، وإلا نعيد `T` نفسه لأنه ليس promise:

```ts
type Awaited<T> = T extends Promise<string> ? string : T;
```

لكن هناك مشكلة. بهذه الطريقة لا نعالج إلا السلاسل النصية داخل `Promise`، بينما علينا معالجة أي حالة. فكيف نفعل ذلك؟ كيف نحصل على النوع من `Promise` إذا كنا لا نعرف ما فيه؟

لهذا الغرض يوفر TypeScript استنتاج الأنواع في الأنواع الشرطية! يمكنك أن تقول للمترجم “عندما تعرف ما هو النوع، ضعه في معامل النوع الخاص بي من فضلك”. يمكنك قراءة المزيد عن [استنتاج الأنواع في الأنواع الشرطية هنا](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-2-8.html#type-inference-in-conditional-types).

بعد أن عرفنا استنتاج الأنواع يمكننا تحديث الحل. فبدلًا من فحص `Promise<string>` في النوع الشرطي نضع `infer R` مكان `string`، لأننا لا نعرف ما الذي يجب أن يكون هناك. كل ما نعرفه أنه `Promise<T>` وبداخله نوع ما.

بمجرد أن يكتشف TypeScript النوع داخل `Promise` يسنده إلى معامل النوع `R` فيصبح متاحًا في فرع “الصحة”. وهناك بالضبط نعيده:

```ts
type Awaited<T> = T extends Promise<infer R> ? R : T;
```

أوشكنا على الانتهاء، لكننا نحصل من النوع `Promise<Promise<string>>` على النوع `Promise<string>`. لذلك علينا تكرار العملية نفسها ذاتيًا، وهذا يتحقق باستخدام النوع `Awaited` نفسه:

```ts
type Awaited<T> = T extends Promise<infer R> ? Awaited<R> : T;
```

## المراجع

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type Inference in Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)

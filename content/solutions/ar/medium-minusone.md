---
id: 2257
title: MinusOne
lang: ar
level: medium
tags: math
origin: ghaiklor
---

## التحدي

لديك عدد (موجب دائمًا) كنوع. يجب أن يعيد نوعك العدد منقوصًا منه واحد.

على سبيل المثال:

```ts
type Zero = MinusOne<1> // 0
type FiftyFour = MinusOne<55> // 54
```

## الحل

هذا تحدٍّ صعب حقًا. لا يملك TypeScript شيئًا يساعد على التعامل مع أنواع الأعداد الحرفية، لا شيء على الإطلاق.

لذلك علينا فعل شيء ملتوٍ هنا، ولا أظن أنني سأستمتع به. ضع في اعتبارك أن هذا الحل أقرب إلى الحيلة، ولا أعرف (وقت الكتابة) إن كانت هناك طرق أفضل.

سألت نفسي: “أين تعاملنا مع أنواع أعداد حرفية دون أن نحددها كأنواع حرفية؟” ولم يخطر ببالي إلا جواب واحد، الـ tuple!

عملنا في بعض التحديات مع tuple وأخذنا أطوالها باستخدام أنواع الوصول المفهرس. هل تذكر الصيغة؟ إنها ببساطة الوصول إلى الخاصية `length` في الـ tuple مباشرة.

لذلك فكرت: لنبنِ tuple بالطول المطلوب (وهو العدد المدخل) ونستنتج منه الجزء الخالي من العنصر الأخير. ثم نأخذ طول الـ tuple المستنتج، وهو أقصر بعنصر واحد.

نبدأ بنوع مساعد لبناء tuple بالطول المطلوب. لنسمِّه `Tuple`:

```typescript
type Tuple<L extends number, T extends unknown[] = []> = never;
```

إنه يقبل طول الـ tuple ومُجمِّعًا مؤقتًا يحمل الـ tuple نفسه. والآن علينا التحقق من أن طول المُجمِّع المؤقت هو المطلوب. ولفعل ذلك نصل إلى الخاصية `length` فيه ونقارنها بالطول المطلوب:

```typescript
type Tuple<L extends number, T extends unknown[] = []> = T["length"] extends L
  ? never
  : never;
```

بمجرد حصولنا على tuple بالطول المطلوب نعيده:

```typescript
type Tuple<L extends number, T extends unknown[] = []> = T["length"] extends L
  ? T
  : never;
```

لكن إذا لم يكن لدينا الـ tuple المطلوب بعد فعلينا بناؤه بطريقة ما. ولفعل ذلك نستخدم الأنواع الذاتية ونلحق عنصرًا بالمُجمِّع المؤقت. ونستمر في ذلك حتى نحصل على مُجمِّع مؤقت بالعدد المطلوب من العناصر:

```typescript
type Tuple<L extends number, T extends unknown[] = []> = T["length"] extends L
  ? T
  : Tuple<L, [...T, unknown]>;
```

والآن إذا استدعينا النوع بالمعامل `5` مثلًا فسنحصل على tuple من 5 عناصر `unknown`. وبالوصول إلى الخاصية `length` في ذلك الـ tuple نحصل على نوع العدد الحرفي `5`. وهذا بالضبط ما أردنا.

كيف نحصل على نوع العدد الحرفي `4` من tuple كهذا؟ باستنتاج الجزء الخالي من العنصر الأخير!

```typescript
type MinusOne<T extends number> = Tuple<T> extends [...infer L, unknown]
  ? never
  : never;
```

باستخدام هذه البنية سنحصل في معامل النوع `L` على الـ tuple دون عنصر `unknown` الأخير. أي tuple أقصر بعنصر واحد.

لم يبقَ إلا إعادة نوع الخاصية `length`:

```typescript
type MinusOne<T extends number> = Tuple<T> extends [...infer L, unknown]
  ? L["length"]
  : never;
```

وهكذا نفذنا عملية طرح بسيطة في نظام الأنواع. باستدعاء `MinusOne<5>` مثلًا سنحصل على النوع الحرفي `4` نتيجةً.

```typescript
type Tuple<L extends number, T extends unknown[] = []> = T["length"] extends L
  ? T
  : Tuple<L, [...T, unknown]>;
type MinusOne<T extends number> = Tuple<T> extends [...infer L, unknown]
  ? L["length"]
  : never;
```

لكن لاحظ أن الإصدارات الأخيرة من TypeScript أدخلت فحوصات للاستدعاءات الذاتية. لذلك، بصراحة، لا نجتاز الاختبارات التي فيها أعداد أكبر من 50. ومعناه أنني لا أستطيع القول إن هذا حل حقيقي.

إذا كانت لديك أفكار أفضل فلا تتردد في التعليق بها مع الشرح. شكرًا!

## المراجع

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Indexed Access Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)

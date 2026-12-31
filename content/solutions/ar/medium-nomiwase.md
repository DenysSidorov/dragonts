---
id: 4260
title: AllCombinations
lang: ar
level: medium
tags: union
origin: ghaiklor
---

## التحدي

نفّذ النوع `AllCombinations<S>` الذي يعيد كل تركيبات السلاسل التي تستخدم حروف `S` مرة واحدة على الأكثر.

على سبيل المثال:

```ts
type AllCombinations_ABC = AllCombinations<'ABC'>;
// should be '' | 'A' | 'B' | 'C' | 'AB' | 'AC' | 'BA' | 'BC' | 'CA' | 'CB' | 'ABC' | 'ACB' | 'BAC' | 'BCA' | 'CAB' | 'CBA'
```

## الحل

استغرق حل هذا التحدي بعض الوقت وبعض التلميحات من الناس. وكان صعبًا جدًا في بعض المواضع. سأبذل ما بوسعي لأشرحه خطوة بخطوة، لكنني لا أستطيع أن أعدك بأنني سأشرح كل شيء بشكل جيد، آسف. لا تتردد في النقاش في التعليقات واقتراح شروحاتك وحلولك، شكرًا!

علينا توليد تركيبات من الحروف. أول ما خطر ببالي هو الحصول على اتحاد الحروف لنتمكن من المرور عليها في أنواع mapped. وللحصول على اتحاد الحروف من سلسلة يمكننا الرجوع إلى حل آخر هنا: [StringToUnion](./medium-string-to-union.md). لن أدخل في التفاصيل هنا. إذا لم تفهم شيئًا فارجع إلى حل [StringToUnion](./medium-string-to-union.md).

إذًا، النوع الذي يعطي اتحاد الحروف من السلسلة هو:

```typescript
type StringToUnion<S> = S extends `${infer C}${infer R}`
  ? C | StringToUnion<R>
  : never;

type R0 = StringToUnion<"ABCD">;
// type R0 = "A" | "B" | "C" | "D"
```

باختصار، نقسم السلسلة إلى الحرف الأول والباقي. يصبح الحرف الأول عنصرًا في الاتحاد، ويُمرَّر الباقي ذاتيًا إلى النوع نفسه. فنحصل بذلك على اتحاد من الحروف، وهو بالضبط ما نحتاج إليه.

بوجود اتحاد الحروف سيكون من الأسهل المرور عليها. لنبدأ بالحالة الفارغة للنوع الذي نحتاج إلى تنفيذه:

```typescript
type AllCombinations<S> = any;
```

لدينا هنا معامل النوع `S` الذي يحتوي على السلسلة التي سنعمل عليها. لنضف معامل نوع آخر يحتوي على اتحاد الحروف ونسمِّه `U`:

```typescript
type AllCombinations<S, U = StringToUnion<S>> = any;
```

والآن كلما استُدعي نوعنا بسلسلة في `S` سيكون لدينا معامل النوع `U` محتويًا على اتحاد حروف `S`. ومن هنا لنجعله يعمل:

```typescript
type R0 = AllCombinations<"ABCD">;
// type S = 'ABCD'
// type U = 'A' | 'B' | 'C' | 'D'
```

لبناء التركيبات علينا أخذ حرف واحد من الاتحاد وإلحاق تركيبات أخرى به. ويجب أن يستمر ذلك حتى تنفد الحروف. لذلك سنبدأ بنوع شرطي يتحقق مما إذا كان الاتحاد فارغًا. تذكّر أن النوع `StringToUnion` يعيد `never` إذا لم توجد حروف. إذًا نحن هنا نتحقق من النوع `never`:

```typescript
type AllCombinations<S, U = StringToUnion<S>> = U extends never ? never : never;
```

إذا كان الاتحاد فارغًا فمعناه أنه لم يبقَ أي حرف، ويمكننا إعادة سلسلة فارغة:

```typescript
type AllCombinations<S, U = StringToUnion<S>> = U extends never ? "" : never;
```

وإلا فعلينا أخذ حرف واحد من الاتحاد مع بقية الحروف. يمكن تحقيق ذلك بسهولة باستخدام أنواع mapped التوزيعية. لكن حتى لا نفعل الكثير دفعة واحدة لنضف الآن نوع mapped يعيد الحروف فقط:

```typescript
type AllCombinations<S, U = StringToUnion<S>> = U extends never
  ? ""
  : { [C in U]: C };
```

بهذا النوع نحصل على نوع كائن تكون مفاتيحه وقيمه حروفًا من السلسلة. مثلًا:

```typescript
type R0 = AllCombinations<"ABCD">;
// type R0 = { A: "A"; } | { B: "B"; } | { C: "C"; } | { D: "D"; }
```

يشتكي المترجم من أن “Type 'U' is not assignable to type 'string | number | symbol'”. ويمكننا إصلاح ذلك بإضافة قيد عام على معامل النوع `U`:

```typescript
type AllCombinations<S, U extends string = StringToUnion<S>> = U extends never
  ? ""
  : { [C in U]: C };
```

والآن بوجود خاصية لكل حرف يمكننا البدء باستبدال الحرف الواحد بالتركيبات. ومعنى ذلك أننا نحتاج بدلًا من `C` كقيمة إلى سلسلة تبدأ بـ `C` ثم تحتوي على تركيبات أخرى:

```typescript
type AllCombinations<S, U extends string = StringToUnion<S>> = U extends never
  ? ""
  : { [C in U]: `${C}${AllCombinations<never, never>}` };
```

لكنني تركت نوعي `never` في المعاملات عند استدعاء النوع `AllCombinations` ذاتيًا. لنفكر فيما ينبغي أن يكون هناك.

معامل النوع الأول `S` هو السلسلة المدخلة. لا نهتم بها في هذه المرحلة لأن لدينا اتحاد حروفها أصلًا. أما معامل النوع الثاني فهو الحروف التي علينا معالجتها. وبما أن أحدها (`C`) موجود في مكانه بالفعل، علينا تمرير البقية من دونه. لذلك نستبعد `C` من الاتحاد:

```typescript
type AllCombinations<S, U extends string = StringToUnion<S>> = U extends never
  ? ""
  : { [C in U]: `${C}${AllCombinations<never, Exclude<U, C>>}` };
```

بما أن `U` اتحاد، فعلينا عند التحقق من النوع `never` أن نضمن ألا يطبق النوع الشرطي التوزيع عليه. لذلك نحيط كليهما بأقواس مربعة. وإلا فلن يجري التحقق من `never` فعليًا. يمكنك قراءة المزيد عن ذلك في حل آخر: [IsNever](./medium-isnever.md).

```typescript
type AllCombinations<S, U extends string = StringToUnion<S>> = [U] extends [
  never,
]
  ? ""
  : { [C in U]: `${C}${AllCombinations<never, Exclude<U, C>>}` };
```

لدينا عند هذه النقطة تركيبات الحروف على شكل كائن. ولتحويلها إلى اتحاد من جديد يمكننا استخدام أنواع الوصول المفهرس على نوع الكائن وأخذ كل شيء من المفاتيح `U`:

```typescript
type AllCombinations<S, U extends string = StringToUnion<S>> = [U] extends [
  never,
]
  ? ""
  : { [C in U]: `${C}${AllCombinations<never, Exclude<U, C>>}` }[U];
```

بهذه الطريقة لم نحصل على كائن من المفاتيح والقيم بل على اتحاد كل القيم في الكائن، أي على تركيباتنا.

القطعة الأخيرة من اللغز هي إضافة سلسلة فارغة إلى اتحادنا:

```typescript
type AllCombinations<S, U extends string = StringToUnion<S>> = [U] extends [
  never,
]
  ? ""
  : "" | { [C in U]: `${C}${AllCombinations<never, Exclude<U, C>>}` }[U];
```

هذا هو الحل الكامل بالنوعين معًا:

```typescript
type StringToUnion<S> = S extends `${infer C}${infer R}`
  ? C | StringToUnion<R>
  : never;

type AllCombinations<S, U extends string = StringToUnion<S>> = [U] extends [
  never,
]
  ? ""
  : "" | { [C in U]: `${C}${AllCombinations<never, Exclude<U, C>>}` }[U];
```

## المراجع

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Generic Constraints](https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-constraints)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Distributive Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#distributive-conditional-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/2/template-literal-types.html)
- [Union Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#union-types)
- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)

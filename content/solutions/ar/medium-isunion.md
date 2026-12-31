---
id: 1097
title: IsUnion
lang: ar
level: medium
tags: union
origin: ghaiklor
---

## التحدي

نفّذ النوع `IsUnion` الذي يأخذ نوعًا مدخلًا `T` ويخبر هل ينتهي `T` إلى نوع اتحاد.

على سبيل المثال:

```ts
type case1 = IsUnion<string> // false
type case2 = IsUnion<string | number> // true
type case3 = IsUnion<[string | number]> // false
```

## الحل

أشعر بالإحباط دائمًا عندما أرى تحديات كهذه. لأننا لا نملك حلًا عامًا لتنفيذ هذا النوع. ولا يوجد نوع مدمج أو أصلي يمكننا استخدامه أيضًا.

لذلك علينا أن نكون مبدعين ونستخدم ما لدينا. لنبدأ بالتفكير في الاتحادات وما تمثله.

عندما تحدد نوعًا بسيطًا مثل `string` فلن يكون أبدًا شيئًا غير `string`. لكن عندما تحدد اتحادًا مثل `string | number` فإنك تحصل على مجموعة من القيم الممكنة من `string` و `number`.

لا تمثل الأنواع البسيطة مجموعة من الأنواع الممكنة، أما الاتحادات فتمثلها. لا معنى لإجراء مرور توزيعي على الأنواع البسيطة، لكن له معنى مع الاتحادات.

وهذا هو الفرق الأساسي الذي يمكننا به اكتشاف ما إذا كان النوع اتحادًا. عند المرور التوزيعي على النوع `T` وهو ليس اتحادًا لا يتغير شيء. لكنه يتغير كثيرًا إذا كان اتحادًا.

في TypeScript ميزة رائعة هي الأنواع الشرطية التوزيعية. عندما تكتب البنية `T extends string ? true : false` حيث `T` اتحاد، فإن الشرط يُطبَّق بشكل توزيعي. ويبدو ذلك تقريبًا كتطبيق النوع الشرطي على كل عنصر في الاتحاد.

```typescript
type IsString<T> = T extends string ? true : false;

// For example, we provide type T = string | number
// It is the same as this
type IsStringDistributive = string extends string
  ? true
  : false | number extends string
  ? true
  : false;
```

هل تدرك إلى أين أتجه؟ باستخدام النوع الشرطي التوزيعي، إذا كان النوع `T` اتحادًا، يمكننا تفريق الاتحاد ومقارنته بالنوع المدخل `T`. فإذا كانا متماثلين فهو ليس اتحادًا. لكن إذا كان اتحادًا فلن يكونا متماثلين لأن `string` لا يوسّع `string | number`، و `number` لا يوسّع `string | number`.

لنبدأ بالتنفيذ! أولًا سنصنع نسخة من النوع المدخل `T` لنحتفظ بالنوع المدخل `T` دون أي تعديل. سنقارن بينهما لاحقًا.

```typescript
type IsUnion<T, C = T> = never;
```

بتطبيق النوع الشرطي نحصل على الدلالات التوزيعية. وداخل فرع “الصحة” من النوع الشرطي سنحصل على كل عنصر من الاتحاد.

```typescript
type IsUnion<T, C = T> = T extends C ? never : never;
```

والآن إلى الجزء الأهم: مقارنة العنصر بالنوع المدخل الأصلي `T`. في حال كان النوعان متماثلين فمعناه أنه لم يُطبَّق أي توزيع، فهو ليس اتحادًا، ومن ثم `false`. وإلا فقد طُبِّق التوزيع ونحن نقارن عنصرًا واحدًا من الاتحاد بالاتحاد نفسه، ومعناه أنه اتحاد، ومن ثم `true`.

```typescript
type IsUnion<T, C = T> = T extends C ? ([C] extends [T] ? false : true) : never;
```

تم! ولتوضيح الأمور دعني أعرض لك ما يحتويه `[C]` و `[T]` في فرع “الصحة” من النوع الشرطي التوزيعي.

عندما نمرر ما ليس اتحادًا، مثل `string`، فإنهما يحتويان على النوع نفسه. ومعناه أنه ليس اتحادًا؛ فنعيد `false`.

```typescript
[T] = [string][C] = [string];
```

لكن إذا مررنا اتحادًا، مثل `string | number`، فإنهما يحتويان على نوعين مختلفين. تحتوي نسختنا `C` على tuple بداخله اتحاد، بينما يحتوي `T` على اتحاد من tuple بفضل الأنواع الشرطية التوزيعية، ومن ثم فهو اتحاد.

```typescript
[T] = [string] | [number]
[C] = [string | number]
```

## المراجع

- [Union Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#union-types)
- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Distributive Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#distributive-conditional-types)
- [Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-1-3.html#tuple-types)

---
id: 296
title: Permutation
lang: ar
level: medium
tags: union
origin: ghaiklor
---

## التحدي

نفّذ نوع التباديل الذي يحوّل أنواع الاتحاد إلى مصفوفة تضم تباديل الاتحادات.

```typescript
type perm = Permutation<'A' | 'B' | 'C'>; // ['A', 'B', 'C'] | ['A', 'C', 'B'] | ['B', 'A', 'C'] | ['B', 'C', 'A'] | ['C', 'A', 'B'] | ['C', 'B', 'A']
```

## الحل

أحد تحدياتي المفضلة. يبدو من النظرة الأولى شديد التعقيد، لكنه ليس كذلك.

لفهم الحل دعني أعرّفك على [خوارزمية “فرّق تسد” (divide and conquer)](https://en.wikipedia.org/wiki/Divide-and-conquer_algorithm). إذا لم تجد حلًا للمهمة كلها فابحث عن حل لجزء منها. لذلك، بدلًا من إيجاد تباديل كل العناصر، لنبدأ بـ 0 أو 1 من العناصر.

إذا أُعطي `never` لـ `T` نعيد مصفوفة فارغة. لأنها لا تحتوي على عناصر، فلا توجد تباديل، ومن ثم مصفوفة فارغة. وإلا فإن `T` يحتوي على عنصر واحد، وكما نعرف فإن تبديل عنصر واحد هو العنصر نفسه. لنكتب ذلك في النوع الشرطي:

```typescript
type Permutation<T> = T extends never ? [] : [T];
```

يجعل الحل أعلاه أحد الاختبارات ينجح بالفعل، وهو الذي يتحقق من التبديل الصحيح للاتحاد من عنصر واحد. تمامًا كما خططنا.

لكن كيف نجد تباديل عنصرين؟ “divide and conquer” نفسها. مثلًا، علينا إيجاد `Permutation<‘A’ | ‘B’>`، فماذا نفعل؟ علينا أخذ العنصر الأول `A` وإيجاد تبديل الباقي من الاتحاد، وهو `Permutation<‘B’>` في حالتنا. وكذلك مع العنصر الثاني `B`. نأخذ العنصر `B` ونجد `Permutation<‘A’>`. وهذا نعرف كيف نفعله أصلًا!

سأحاول رسم ذلك:

```text
Permutation<‘A’ | ‘B’> -> [‘A’, ...Permutation<‘B’>] + [‘B’, ...Permutation<‘A’>] -> [‘A’, ‘B’] + [‘B’, ‘A’]
```

هكذا، مهما تعمقنا في الاستدعاء الذاتي فسنتوقف في النهاية عند حالته الأساسية. والحالة الأساسية هي عندما نحتاج إلى إيجاد تبديل عنصر واحد، والجواب عن ذلك نعرفه.

والآن كيف ننفذ ذلك في نظام الأنواع؟ الأنواع الشرطية في TypeScript توزيعية على الاتحادات. لذلك عندما نكتب `T extends Some<T>` ويكون `T` اتحادًا، فإن ما يفعله TypeScript فعليًا هو أخذ كل عنصر من الاتحاد `T` وتطبيق الشرط عليه. وبكتابة `T extends infer U ? U : never` يمكننا المرور على الاتحاد وأخذ العناصر منه. وبهذا يمكننا استبعاد العناصر من الاستدعاءات الذاتية.

بمعرفة العناصر في الاتحاد وما يجب استبعاده من الاستدعاء الذاتي يمكننا تنفيذ “divide and conquer”. لنستبدل حالة `[T]` بخوارزميتنا:

```typescript
type Permutation<T> = T extends never
  ? []
  : T extends infer U
  ? [U, ...Permutation<Exclude<T, U>>]
  : [];
```

اقتربنا من الحل. نظريًا كان ينبغي أن يعمل، لكنه لا يعمل. ما الخطأ؟ نحصل على `never` بدلًا من التباديل. وبعد بعض التحقيق وُجد أن علينا وضع `T` داخل مصفوفة:

```typescript
type Permutation<T> = [T] extends [never]
  ? []
  : T extends infer U
  ? [U, ...Permutation<Exclude<T, U>>]
  : [];
```

والآن بقي الجزء الأكثر مخالفة للحدس، وبصراحة ما زلت لا أفهم ما يحدث هناك. في حالتنا لا يعمل `T extends infer U` بالطريقة التي توقعتها. وقد ذُهلت عندما رأيت أن نسخ معامل النوع `T` إلى آخر حل المشكلة:

```typescript
type Permutation<T, C = T> = [T] extends [never]
  ? []
  : C extends infer U
  ? [U, ...Permutation<Exclude<T, U>>]
  : [];
```

## المراجع

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)

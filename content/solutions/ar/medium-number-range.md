---
id: 8640
title: Number Range
lang: ar
level: medium
tags: union number
origin: ghaiklor
---

## التحدي

نريد أحيانًا تقييد مجال الأعداد... على سبيل المثال.

```ts
type result = NumberRange<2 , 9> //  | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 
```

## الحل

أحب التحديات الحسابية ولا أحبها في الوقت نفسه. إنها صعبة وتعتمد على حيل ملتوية. أحبها لأنها صعبة، ولا أحبها لأنها تعتمد على الحيل.

على أي حال، لنبدأ بالأعداد. نحتاج إلى اتحاد من بعض الأعداد المحددة. ويمكننا استخدام أنواع البحث لذلك. مثلًا، إذا كان لدينا tuple بمجال 0-5 يمكننا استخدام البحث بالنوع `number` للحصول على اتحاد:

```typescript
type R0 = [0, 1, 2, 3, 4, 5][number];
// R0 is 0 | 1 | 2 | 3 | 4 | 5
```

لذلك إذا كان لدينا tuple بالأعداد المطلوبة يمكننا حل التحدي. فكيف نبنيه؟

لنبدأ ببناء tuple بطول محدد. سنسمي النوع الذي يفعل ذلك `Tuple`. سيكون له معامل نوع واحد `L` نحدد به طول الـ tuple الذي سيُبنى:

```typescript
type Tuple<L extends number> = any;
```

مثلًا، نحتاج إلى بناء tuple طوله 2. يعني أن معامل النوع `L` سيكون 2. فما الذي نحتاج إلى المقارنة به؟

بوجود tuple يمكننا استخدام أنواع البحث للوصول إلى الخاصية `length`. وهي تعطي طول الـ tuple كعدد. فإذا كان طول الـ tuple يساوي معامل النوع `L` فقد بنينا الـ tuple:

```typescript
type Tuple<L extends number> = A["length"] extends L ? never : never;
```

لنضف معامل النوع `A` (المُجمِّع) إلى التعريف ونجعله فارغًا افتراضيًا لإصلاح خطأ الترجمة القائل إن `A` غير معرَّف:

```typescript
type Tuple<L extends number, A extends never[] = []> = A["length"] extends L
  ? never
  : never;
```

طول المُجمِّع الآن 0 والطول المطلوب 2، لذلك لا يتطابق الشرط. في هذه الحالة نستدعي أنفسنا ذاتيًا ونملأ عنصرًا واحدًا في المُجمِّع حتى نصل إلى مُجمِّع بالطول المطلوب:

```typescript
type Tuple<L extends number, A extends never[] = []> = A["length"] extends L
  ? never
  : Tuple<L, [...A, never]>;
```

بمجرد أن يصبح لدينا مُجمِّع بالطول المطلوب سيتحقق الشرط في النوع الشرطي ويمكننا إعادته:

```typescript
type Tuple<L extends number, A extends never[] = []> = A["length"] extends L
  ? A
  : Tuple<L, [...A, never]>;
```

استخدام هذا النوع سهل جدًا. مثلًا، إذا حددنا 5 طولًا للـ tuple نحصل على 5 من never:

```typescript
type R0 = Tuple<5>;
// R0 is [never, never, never, never, never]
```

لدينا نوع يستطيع بناء tuple بالطول المطلوب مملوء بالنوع `never`. والآن لنعد إلى التحدي نفسه.

لدينا معامل أدنى (L) ومعامل أعلى (H) يحددان الحد الأدنى والأقصى للمجال:

```typescript
type NumberRange<L, H> = any;
```

ببناء tuple طوله `L` مملوء بـ `never` نحصل على مجال 0-L، ونمرره افتراضيًا إلى مُجمِّع آخر `A`:

```typescript
type NumberRange<
  L extends number,
  H extends number,
  A extends number[] = Tuple<L>,
> = any;
```

والآن نحن عند الموضع `L` وعلينا أن نبدأ بملء الـ tuple بأعداد حقيقية سنأخذها لاحقًا في اتحاد. بما أن القيم في الـ tuple تساوي فهارسها يمكننا أخذ الخاصية `length` نفسها كقيمة:

```typescript
type NumberRange<
  L extends number,
  H extends number,
  A extends number[] = Tuple<L>,
> = [...A, A["length"]];
```

إذًا كل شيء حتى `L` هو `never`، ونحصل الآن على أعداد حقيقية ابتداءً من `L`. علينا فعل ذلك ذاتيًا حتى نصل إلى الموضع `H`. لذلك نتحقق مما إذا كان طول المُجمِّع يساوي `H`، وإلا نستدعي ذاتيًا:

```typescript
type NumberRange<
  L extends number,
  H extends number,
  A extends number[] = Tuple<L>,
> = A["length"] extends H ? never : NumberRange<L, H, [...A, A["length"]]>;
```

لدينا عند هذه النقطة tuple مبني بأنواع `never` حتى الموضع `L` وأعداد حقيقية حتى الموضع `H`. ولم يبقَ إلا إعادة المُجمِّع المبني عندما يساوي الطول `H`:

```typescript
type NumberRange<
  L extends number,
  H extends number,
  A extends number[] = Tuple<L>,
> = A["length"] extends H ? A : NumberRange<L, H, [...A, A["length"]]>;
```

لكن المُجمِّع لا يحتوي على العنصر الأخير. لذلك نضيف قيمة `length` إلى الـ tuple أيضًا:

```typescript
type NumberRange<
  L extends number,
  H extends number,
  A extends number[] = Tuple<L>,
> = A["length"] extends H
  ? [...A, A["length"]]
  : NumberRange<L, H, [...A, A["length"]]>;
```

لدينا الآن الـ tuple المطلوب. فيه أنواع `never` من `0` إلى `L` وأعداد من `L` إلى `H`. لكن أنواع `never` تُتجاهل في الاتحادات، فلا داعي للقلق. والخطوة الأخيرة هي إجراء بحث بالنوع `number` للحصول على اتحاد:

```typescript
type NumberRange<
  L extends number,
  H extends number,
  A extends number[] = Tuple<L>,
> = A["length"] extends H
  ? [...A, A["length"]][number]
  : NumberRange<L, H, [...A, A["length"]]>;
```

الحل الكامل متضمنًا النوع `Tuple`:

```typescript
type Tuple<L extends number, A extends never[] = []> = A["length"] extends L
  ? A
  : Tuple<L, [...A, never]>;

type NumberRange<
  L extends number,
  H extends number,
  A extends number[] = Tuple<L>,
> = A["length"] extends H
  ? [...A, A["length"]][number]
  : NumberRange<L, H, [...A, A["length"]]>;
```

أعرف أنه من الصعب استيعاب كل هذا في البداية. خذ وقتك، واقرأه عدة مرات، وتتبّع الكود، وستفهمه قريبًا.

## المراجع

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Generic Constraints](https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-constraints)
- [Indexed Access Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)

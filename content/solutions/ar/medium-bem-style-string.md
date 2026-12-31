---
id: 3326
title: BEM Style String
lang: ar
level: medium
tags: template-literal union tuple
origin: ghaiklor
---

## التحدي

منهجية Block, Element, Modifier (BEM) أسلوب شائع لتسمية الأصناف في CSS.

مثلًا، يُكتب المكوّن Block على شكل `btn`، والعنصر الذي يعتمد على البلوك على شكل `btn__price`، والمُعدِّل الذي يغيّر مظهر البلوك على شكل `btn--big` أو `btn__price--warning`.

نفّذ `BEM<B, E, M>` الذي يولّد اتحاد سلاسل من هذه المعاملات الثلاثة. حيث `B` سلسلة حرفية، و `E` و `M` مصفوفتا سلاسل (قد تكونان فارغتين).

## الحل

في هذا التحدي يُطلب منا بناء سلسلة محددة وفق قواعد. هناك 3 قواعد نتبعها: Block و Element و Modifier. ولكي يبقى الحل بسيطًا أقترح تقسيمها إلى ثلاثة أنواع منفصلة.

نبدأ بالأول، أي Block:

```typescript
type Block<B extends string> = any;
```

هذا سهل جدًا، لأن كل ما علينا فعله هو إعادة نوع قالب حرفي فيه معامل النوع المدخل:

```typescript
type Block<B extends string> = `${B}`;
```

التالي هو Element. وهو ليس نوع قالب حرفي مباشرًا مثل Block، لأن مصفوفة العناصر قد تكون فارغة. لذلك علينا التحقق من أن المصفوفة ليست فارغة، وإن لم تكن فارغة نبني السلسلة. وبما أننا نعرف أن المصفوفة الفارغة تعيد النوع `never` عند الوصول إليها بـ `T[number]`، يمكننا استخدام نوع شرطي للتحقق من ذلك:

```typescript
type Element<E extends string[]> = E[number] extends never ? never : never;
```

إذا كانت مصفوفة العناصر فارغة فما علينا إلا إعادة نوع حرفي فارغ (لا حاجة إلى سلسلة تبدأ بالبادئة `__`):

```typescript
type Element<E extends string[]> = E[number] extends never ? `` : never;
```

وعندما نعرف أن المصفوفة ليست فارغة نحتاج إلى إضافة البادئة `__` ثم ضم تلك العناصر في نوع قالب حرفي:

```typescript
type Element<E extends string[]> = E[number] extends never
  ? ``
  : `__${E[number]}`;
```

نطبق المنطق نفسه على الأخير وهو Modifier. إذا كانت مصفوفة المُعدِّلات فارغة فأعد نوعًا حرفيًا فارغًا. وإلا فأعد بادئة مع اتحاد المُعدِّلات:

```typescript
type Modifier<M extends string[]> = M[number] extends never
  ? ``
  : `--${M[number]}`;
```

لم يبقَ إلا دمج هذه الأنواع 3 في نوعنا الأولي:

```typescript
type BEM<
  B extends string,
  E extends string[],
  M extends string[],
> = `${Block<B>}${Element<E>}${Modifier<M>}`;
```

والحل الكامل بكل الأنواع 4 يبدو هكذا:

```typescript
type Block<B extends string> = `${B}`;
type Element<E extends string[]> = E[number] extends never
  ? ``
  : `__${E[number]}`;
type Modifier<M extends string[]> = M[number] extends never
  ? ``
  : `--${M[number]}`;
type BEM<
  B extends string,
  E extends string[],
  M extends string[],
> = `${Block<B>}${Element<E>}${Modifier<M>}`;
```

## المراجع

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Generic Constraints](https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-constraints)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/2/template-literal-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)

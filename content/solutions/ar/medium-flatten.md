---
id: 459
title: Flatten
lang: ar
level: medium
tags: array
origin: ghaiklor
---

## التحدي

في هذا التحدي عليك كتابة نوع يأخذ مصفوفة ويعطي نوع المصفوفة المسطّحة.

على سبيل المثال:

```ts
type flatten = Flatten<[1, 2, [3, 4], [[[5]]]]> // [1, 2, 3, 4, 5]
```

## الحل

الحالة الأساسية هنا هي المصفوفة الفارغة. فعندما نحصل على مصفوفة فارغة نعيد مصفوفة فارغة، فهي مسطّحة أصلًا. وإلا نعيد `T` نفسه:

```typescript
type Flatten<T> = T extends [] ? [] : T;
```

لكن إذا لم يكن `T` مصفوفة فارغة، فمعناه أن لدينا إما مصفوفة فيها عناصر أو عنصرًا بحد ذاته. ماذا علينا أن نفعل إذا كانت مصفوفة فيها عناصر؟ علينا استنتاج عنصر منها والذيل. ويمكننا الآن إعادة العناصر المستنتجة فقط:

```typescript
type Flatten<T> = T extends []
  ? []
  : T extends [infer H, ...infer T]
  ? [H, T]
  : [T];
```

وبالمناسبة، لاحظ الحالة التي لا تكون فيها مصفوفة ذات عناصر. معناها أنها ليست مصفوفة أصلًا، لذلك نعاملها كعنصر بحد ذاته ونعيده مغلفًا في tuple.

بعد معرفة رأس المصفوفة وذيلها يمكننا استدعاء `Flatten` ذاتيًا مرة بعد مرة وتمرير تلك العناصر المستنتجة إليه. بهذه الطريقة نسطّح كل عنصر حتى لا يعود مصفوفة ونعيد العنصر نفسه `[T]`:

```typescript
type Flatten<T> = T extends []
  ? []
  : T extends [infer H, ...infer T]
  ? [...Flatten<H>, ...Flatten<T>]
  : [T];
```

## المراجع

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)

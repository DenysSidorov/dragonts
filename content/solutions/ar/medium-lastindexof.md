---
id: 5317
title: LastIndexOf
lang: ar
level: medium
tags: array
origin: ghaiklor
---

## التحدي

نفّذ نسخة الأنواع من `Array.lastIndexOf`، حيث يأخذ `LastIndexOf<T, U>` مصفوفة `T` وأي `U` ويعيد فهرس آخر `U` في المصفوفة `T`

على سبيل المثال:

```typescript
type Res1 = LastIndexOf<[1, 2, 3, 2, 1], 2> // 3
type Res2 = LastIndexOf<[0, 0, 0], 2> // -1
```

## الحل

للعثور على الفهرس الأخير في الـ tuple يمكننا التعداد من الجهة اليمنى حتى العثور على العنصر. وبمجرد العثور على التطابق نأخذ موقعه. يبدو الأمر بسيطًا، فلنبدأ.

كالمعتاد، نوع فارغ لنبدأ به:

```typescript
type LastIndexOf<T, U> = any;
```

في هذا النوع معاملا نوع `T` و `U`، حيث `T` هو tuple و `U` هو العنصر الذي نبحث عنه. نبدأ بنوع شرطي نستنتج فيه جزأين من الـ tuple. أحدهما العنصر الأخير (`I`) والآخر هو الباقي (`R`):

```typescript
type LastIndexOf<T, U> = T extends [...infer R, infer I] ? never : never;
```

عندما يكون لدينا عنصر من الجهة اليمنى يمكننا التحقق من أنه يساوي العنصر الذي نبحث عنه. يمكن للنوع المدمج `Equal` أن يساعدنا في ذلك:

```typescript
type LastIndexOf<T, U> = T extends [...infer R, infer I]
  ? Equal<I, U> extends true
    ? never
    : never
  : never;
```

ماذا لو وُجد تطابق؟ معناه أننا عثرنا على العنصر، لكن ما الفهرس؟ فهرس التطابق يساوي طول الجزء المتبقي على اليسار، أليس كذلك؟ لذلك يمكننا استخدام الطول المتبقي كفهرس:

```typescript
type LastIndexOf<T, U> = T extends [...infer R, infer I]
  ? Equal<I, U> extends true
    ? R["length"]
    : never
  : never;
```

إذا لم يوجد تطابق فعلينا الاستمرار في البحث عن الفهرس ذاتيًا:

```typescript
type LastIndexOf<T, U> = T extends [...infer R, infer I]
  ? Equal<I, U> extends true
    ? R["length"]
    : LastIndexOf<R, U>
  : never;
```

وأخيرًا، إذا لم نعثر على أي تطابق نعيد `-1` جوابًا:

```typescript
type LastIndexOf<T, U> = T extends [...infer R, infer I]
  ? Equal<I, U> extends true
    ? R["length"]
    : LastIndexOf<R, U>
  : -1;
```

## المراجع

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Indexed Access Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)

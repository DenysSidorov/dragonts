---
id: 5360
title: Unique
lang: ar
level: medium
tags: array
origin: ghaiklor
---

## التحدي

نفّذ نسخة الأنواع من Lodash.uniq، حيث يأخذ Unique<T> مصفوفة T ويعيد المصفوفة T بدون قيم مكررة.

```ts
type Res = Unique<[1, 1, 2, 2, 3, 3]>; // expected to be [1, 2, 3]
type Res1 = Unique<[1, 2, 3, 4, 4, 5, 6, 7]>; // expected to be [1, 2, 3, 4, 5, 6, 7]
type Res2 = Unique<[1, "a", 2, "b", 2, "a"]>; // expected to be [1, "a", 2, "b"]
type Res3 = Unique<[string, number, 1, "a", 1, string, 2, "b", 2, number]>; // expected to be [string, number, 1, "a", 2, "b"]
type Res4 = Unique<[unknown, unknown, any, any, never, never]>; // expected to be [unknown, any, never]
```

## الحل

في هذا التحدي علينا تنفيذ الدالة `.uniq()` من lodash في نظام الأنواع. يجب أن يأخذ نوعنا معامل نوع واحدًا هو tuple من العناصر. وعلينا استبعاد المكرر منها وترك المجموعة الفريدة من العناصر فقط.

سأبدأ بالنوع الأولي:

```typescript
type Unique<T> = any;
```

للتحقق مما إذا كان العنصر فريدًا في الـ tuple علينا أخذه منه أولًا. ولفعل ذلك سنستخدم الاستنتاج داخل النوع الشرطي.

لكننا سنفعل ذلك بترتيب معكوس. لاحظ ترتيب العناصر الفريدة في النتيجة المتوقعة. إذا فعلنا ذلك على شكل `[infer H, ...infer T]` فستكون لدينا في النهاية نتيجة بترتيب خاطئ. لذلك آخذ العنصر الأخير من الـ tuple كعنصر وأضع بقية الـ tuple في الرأس:

```typescript
type Unique<T> = T extends [...infer H, infer T] ? never : never;
```

والآن بوجود العنصر في معامل النوع `T`، ما الذي يجب أن نتحقق منه؟ علينا التحقق مما إذا كان العنصر `T` موجودًا في الجزء الآخر من الـ tuple، أي في رأسه:

```typescript
type Unique<T> = T extends [...infer H, infer T]
  ? T extends H[number]
    ? never
    : never
  : never;
```

يمكننا استخدام النوع الشرطي `T extends H[number]` للتحقق مما إذا كان النوع `T` في اتحاد عناصر `H`. إذا كان كذلك فمعناه أن `T` مكرر وعلينا تجاوزه. أي أننا نعيد ما بقي في الرأس فقط:

```typescript
type Unique<T> = T extends [...infer H, infer T]
  ? T extends H[number]
    ? [...Unique<H>]
    : never
  : never;
```

لكن إذا لم يكن في الرأس فمعناه أنه عنصر فريد! في هذه الحالة نعيد الـ tuple متضمنًا `T`:

```typescript
type Unique<T> = T extends [...infer H, infer T]
  ? T extends H[number]
    ? [...Unique<H>]
    : [...Unique<H>, T]
  : never;
```

الحالة الأخيرة التي بقيت هي عندما لا يطابق معامل النوع المدخل `T` شكل الـ tuple. في هذه الحالة نعيد tuple فارغًا حتى لا نفسد النشر في الاستدعاء الذاتي:

```typescript
type Unique<T> = T extends [...infer H, infer T]
  ? T extends H[number]
    ? [...Unique<H>]
    : [...Unique<H>, T]
  : [];
```

بهذه الطريقة نفذنا نوعًا يعيد tuple من العناصر الفريدة.

## المراجع

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)

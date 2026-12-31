---
id: 949
title: AnyOf
lang: ar
level: medium
tags: array
origin: ghaiklor
---

## التحدي

نفّذ الدالة `any` الشبيهة بدالة Python في نظام الأنواع. يأخذ النوع مصفوفة ويعيد `true` إذا كان أي عنصر في المصفوفة صحيحًا. وإذا كانت المصفوفة فارغة فأعد `false`.

على سبيل المثال:

```ts
type Sample1 = AnyOf<[1, "", false, [], {}]> // expected to be true.
type Sample2 = AnyOf<[0, "", false, [], {}]> // expected to be false.
```

## الحل

عندما رأيت هذا التحدي كانت فكرتي الأولى استخدام [الأنواع الشرطية التوزيعية](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#distributive-conditional-types).

يمكننا استخدام الصيغة `T[number]` للحصول على اتحاد كل عناصر الـ tuple. وبالمرور على اتحاد العناصر نحصل على اتحاد من النوع `false` أو `true`. إذا أعادت كل العناصر `false` فالنتيجة هي النوع الحرفي `false`. لكن وجود عنصر واحد صحيح يأتي بالنوع الحرفي `true`. فيحتوي الاتحاد عندها على `false` و `true` معًا، وينتج عنهما `boolean`. وبمقارنة نتيجة الاتحاد بالنوع الحرفي `false` يمكننا معرفة هل وُجد عنصر `true`.

لكن التنفيذ جاء غريبًا جدًا. لم يعجبني، انظر:

```typescript
type AnyOf<T extends readonly any[], I = T[number]> = (
  I extends any ? (I extends Falsy ? false : true) : never
) extends false
  ? false
  : true;
```

فبدأت أفكر، هل يمكننا جعله أسهل صيانة؟ اتضح أن ذلك ممكن. لنتذكر الاستنتاج من أنواع tuple مع أنواع tuple المتغيرة. تذكّر أننا استخدمناهما عند حل [Last](./medium-last.md) أو [Pop](./medium-pop.md) وما شابه.

نبدأ باستنتاج عنصر واحد من الـ tuple وباقي العناصر:

```typescript
type AnyOf<T extends readonly any[]> = T extends [infer H, ...infer T]
  ? never
  : never;
```

كيف نتحقق من أن العنصر المستنتج `H` يُعدّ خطأً (falsy)؟ أولًا، يمكننا بناء نوع يمثل الأنواع التي تُعدّ خطأً. لنسمِّه `Falsy`:

```typescript
type Falsy = 0 | "" | false | [] | { [P in any]: never };
```

بعد أن صار لدينا نوع يمثل هذه القيم يمكننا استخدام نوع شرطي للتحقق من أن `H` يوسّع ذلك النوع:

```typescript
type AnyOf<T extends readonly any[]> = T extends [infer H, ...infer T]
  ? H extends Falsy
    ? never
    : never
  : never;
```

ماذا نفعل إذا كان العنصر falsy؟ معناه أننا ما زلنا نحاول معرفة هل يوجد عنصر truthy واحد على الأقل. لذلك نتابع بشكل ذاتي:

```typescript
type AnyOf<T extends readonly any[]> = T extends [infer H, ...infer T]
  ? H extends Falsy
    ? AnyOf<T>
    : never
  : never;
```

وأخيرًا، عندما نرى أن العنصر ليس falsy فهو truthy. لا معنى لمتابعة الاستدعاء الذاتي، لأننا نعرف أن العنصر المطلوب موجود. فنخرج من الاستدعاء الذاتي بإعادة النوع الحرفي `true`:

```typescript
type AnyOf<T extends readonly any[]> = T extends [infer H, ...infer T]
  ? H extends Falsy
    ? AnyOf<T>
    : true
  : never;
```

الحالة الأخيرة هي أن يكون لدينا tuple فارغ. عندها لن ينجح الاستنتاج، ومعناه أنه لا توجد عناصر truthy بالتأكيد. يمكننا إعادة `false` في هذه الحالة:

```typescript
type AnyOf<T extends readonly any[]> = T extends [infer H, ...infer T]
  ? H extends Falsy
    ? AnyOf<T>
    : true
  : false;
```

هكذا أنشأنا تنفيذًا للدالة `AnyOf` في نظام الأنواع. وللرجوع إليه، هذا هو التنفيذ كاملًا:

```typescript
type Falsy = 0 | "" | false | [] | { [P in any]: never };

type AnyOf<T extends readonly any[]> = T extends [infer H, ...infer T]
  ? H extends Falsy
    ? AnyOf<T>
    : true
  : false;
```

## المراجع

- [Union Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#union-types)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)

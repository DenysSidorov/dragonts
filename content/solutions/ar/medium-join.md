---
id: 5310
title: Join
lang: ar
level: medium
tags: array
origin: ghaiklor
---

## التحدي

نفّذ نسخة الأنواع من Array.join، حيث يأخذ Join<T, U> مصفوفة T وسلسلة أو عددًا U ويعيد المصفوفة T مضمومة بـ U.

```ts
type Res = Join<["a", "p", "p", "l", "e"], "-">; // expected to be 'a-p-p-l-e'
type Res1 = Join<["Hello", "World"], " ">; // expected to be 'Hello World'
type Res2 = Join<["2", "2", "2"], 1>; // expected to be '21212'
type Res3 = Join<["o"], "u">; // expected to be 'o'
```

## الحل

عند النظرة الأولى يبدو أن أبسط حل هو المرور على العناصر في الـ tuple واحدًا واحدًا وإعادة نوع قالب حرفي بمحتواها والفاصل.

نبدأ بالحالة الفارغة للنوع الذي علينا تنفيذه:

```typescript
type Join<T, U> = any;
```

الحيلة الكلاسيكية للمرور على الـ tuple هي استنتاج العنصر الأول والباقي ثم الاستدعاء الذاتي. لنضف الاستنتاج أولًا:

```typescript
type Join<T, U> = T extends [infer S, ...infer R] ? never : never;
```

نستنتج هنا السلسلة من الـ tuple في (`S`) والباقي في (`R`). ماذا علينا أن نفعل بالسلسلة المستنتجة؟ علينا إلحاق الفاصل بها من معامل النوع `U`:

```typescript
type Join<T, U> = T extends [infer S, ...infer R] ? `${S}${U}` : never;
```

بنوع كهذا يمكننا إلحاق الفاصل بالعنصر الأول في الـ tuple. لكن علينا فعل ذلك حتى نهاية الـ tuple، لذلك نستمر في ضم الباقي:

```typescript
type Join<T, U> = T extends [infer S, ...infer R]
  ? `${S}${U}${Join<R, U>}`
  : never;
```

لكننا نسينا الحالة التي لا توجد فيها عناصر للضم. في هذه الحالة نعيد سلسلة فارغة حتى لا نفسد شيئًا في النتيجة:

```typescript
type Join<T, U> = T extends [infer S, ...infer R]
  ? `${S}${U}${Join<R, U>}`
  : "";
```

يبدو أن لدينا حلًا يعمل، لكن هناك بعض أخطاء الترجمة. لنصلحها أولًا. الأول هو “Type 'S' is not assignable to type 'string | number | bigint | boolean | null | undefined'”. وعلى معامل النوع `U` الخطأ نفسه أيضًا. يمكننا إصلاح ذلك بفرض قيود على الأنواع العامة:

```typescript
type Join<T extends string[], U extends string | number> = T extends [
  infer S,
  ...infer R,
]
  ? `${S}${U}${Join<R, U>}`
  : "";
```

بهذه القيود نتحقق من أن معاملات النوع المدخلة هي ما نتوقعه. والآن علينا أن نخبر المترجم بأن الأنواع التي نستنتجها سلاسل نصية أيضًا. لذلك نضيف ذلك في موضع الاستنتاج أيضًا:

```typescript
type Join<T extends string[], U extends string | number> = T extends [
  infer S extends string,
  ...infer R extends string[],
]
  ? `${S}${U}${Join<R, U>}`
  : "";
```

اقتربنا كثيرًا، لكن ليس تمامًا... سيضيف هذا الحل شرطة واحدة في النهاية، وهو ما لا نريده. مثلًا، عند تمرير apple ستحصل على:

```typescript
type R0 = Join<["a", "p", "p", "l", "e"], "-">;
// type R0 = "a-p-p-l-e-"
```

كيف نحذفها من هناك؟ بدلًا من وضع الفاصل مباشرة لنتحقق من وجود سلاسل متبقية للمعالجة:

```typescript
type Join<T extends string[], U extends string | number> = T extends [
  infer S extends string,
  ...infer R extends string[],
]
  ? `${S}${R["length"] extends 0 ? never : never}${Join<R, U>}`
  : "";
```

لفعل ذلك نتحقق من `length` في الـ tuple المسمى `R` الذي يحتوي على الباقي. إذا كان الباقي فارغًا فمعناه أنه لا يوجد شيء آخر للمعالجة، فلا نحتاج إلى فاصل هناك:

```typescript
type Join<T extends string[], U extends string | number> = T extends [
  infer S extends string,
  ...infer R extends string[],
]
  ? `${S}${R["length"] extends 0 ? "" : never}${Join<R, U>}`
  : "";
```

وفي كل الحالات الأخرى نضع الفاصل:

```typescript
type Join<T extends string[], U extends string | number> = T extends [
  infer S extends string,
  ...infer R extends string[],
]
  ? `${S}${R["length"] extends 0 ? "" : U}${Join<R, U>}`
  : "";
```

## المراجع

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Generic Constraints](https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-constraints)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)
- [Indexed Access Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)

---
id: 4803
title: Trim Right
lang: ar
level: medium
tags: template-literal
origin: ghaiklor
---

## التحدي

نفّذ `TrimRight<T>` الذي يأخذ نوع سلسلة محددًا ويعيد سلسلة جديدة بعد إزالة المسافات البيضاء من نهايتها.

على سبيل المثال:

```ts
type Trimmed = TrimRight<'   Hello World    '> // expected to be '   Hello World'
```

## الحل

هذا التحدي في الواقع هو نفسه [Trim](./medium-trim.md) أو [Trim Left](./medium-trimleft.md). لكن علينا هذه المرة إزالة المسافات البيضاء من الجهة اليمنى.

كالمعتاد، نبدأ بالحالة الفارغة للنوع الذي نحتاج إلى تنفيذه:

```typescript
type TrimRight<S extends string> = any;
```

والآن، كيف نتحقق من أن السلسلة تنتهي بمسافة بيضاء؟ لفعل ذلك يمكننا استخدام نوع شرطي نأخذ فيه نوع السلسلة الحرفية المدخلة مع مسافة إضافية بعدها:

```typescript
type TrimRight<S extends string> = S extends `${infer T} ` ? never : never;
```

لاحظ الجزء `infer T` هناك. إذا كانت السلسلة تنتهي فعلًا بمسافة فعلينا أخذ الجزء الخالي من المسافة. لذلك نستنتج ذلك الجزء من السلسلة في معامل النوع `T`.

بوجود جزء السلسلة الخالي من المسافة اليمنى يمكننا إعادته:

```typescript
type TrimRight<S extends string> = S extends `${infer T} ` ? T : never;
```

لكن هذا الحل يعالج مشكلة مسافة واحدة فقط. ماذا لو كان هناك المزيد؟ ولتغطية ذلك علينا الاستمرار في إزالة المسافات حتى لا يبقى أي منها. ويتحقق ذلك بسهولة باستدعاء النوع نفسه ذاتيًا:

```typescript
type TrimRight<S extends string> = S extends `${infer T} `
  ? TrimRight<T>
  : never;
```

والآن سيزيل نوعنا المسافات ذاتيًا واحدة تلو الأخرى حتى لا تبقى أي مسافة. وفي هذه الحالة لن يتطابق النوع الشرطي وسندخل فرع الخطأ. وهناك، بما أنه لا توجد مسافات في هذه المرحلة، يمكننا إعادة السلسلة المدخلة دون تغيير:

```typescript
type TrimRight<S extends string> = S extends `${infer T} ` ? TrimRight<T> : S;
```

ظننت أن هذا هو الحل. لكنني أرى أن بعض الاختبارات تفشل. وذلك لأننا لا نعالج حروف الجدولة (tab) والسطر الجديد أيضًا. لنضعها إذًا في نوع منفصل اسمه `Whitespace` نعدّد فيه الحروف التي سنعالجها:

```typescript
type Whitespace = " " | "\n" | "\t";
```

واستبدل الحرف المكتوب مباشرة بالنوع فحسب:

```typescript
type TrimRight<S extends string> = S extends `${infer T}${Whitespace}`
  ? TrimRight<T>
  : S;
```

الحل الكامل متضمنًا النوعين هو:

```typescript
type Whitespace = " " | "\n" | "\t";
type TrimRight<S extends string> = S extends `${infer T}${Whitespace}`
  ? TrimRight<T>
  : S;
```

## المراجع

- [Union Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#union-types)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive conditional types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)

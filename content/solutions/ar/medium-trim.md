---
id: 108
title: Trim
lang: ar
level: medium
tags: template-literal
origin: ghaiklor
---

## التحدي

نفّذ `Trim<T>` الذي يأخذ نوع سلسلة محددًا ويعيد سلسلة جديدة بعد إزالة المسافات البيضاء من الطرفين.

على سبيل المثال

```ts
type trimmed = Trim<'  Hello World  '> // expected to be 'Hello World'
```

## الحل

مهمة [`TrimLeft<T>`](./medium-trimleft.md) نفسها (تقريبًا). هناك استخدمنا [أنواع القوالب الحرفية](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types) لتمثيل السلسلة في نظام الأنواع.

لدينا الآن ثلاث حالات: مسافات على يسار السلسلة، ومسافات على يمينها، وسلسلة بلا أي مسافة من الجهتين.

لنبدأ بنمذجة الحالة التي توجد فيها مسافات على الجهة اليسرى. بجمع أنواع القوالب الحرفية مع الأنواع الشرطية يمكننا استنتاج بقية السلسلة دون المسافات. في هذه الحالة نستمر في إزالة المسافات من اليسار ذاتيًا حتى لا تبقى مسافات، ونعيد السلسلة دون تغيير:

```ts
type Trim<S> = S extends ` ${infer R}` ? Trim<R> : S;
```

بمجرد انتهاء المسافات على اليسار علينا التحقق من وجودها على اليمين وفعل الشيء نفسه:

```ts
type Trim<S> = S extends ` ${infer R}`
  ? Trim<R>
  : S extends `${infer L} `
  ? Trim<L>
  : S;
```

بهذه الطريقة نفصل المسافات عن اليسار ثم عن اليمين. وحتى لا تبقى أي مسافات نعيد السلسلة نفسها فحسب.

لكن بعض الاختبارات تفشل الآن. وذلك لأننا لا نعالج الأسطر الجديدة وحروف الجدولة.

لا أريد تكرار أنواع الاتحاد، لذلك صنعت نوعًا منفصلًا واستبدلت المسافات بنوع الاتحاد منه:

```ts
type Whitespace = " " | "\n" | "\t";
type Trim<S> = S extends `${Whitespace}${infer R}`
  ? Trim<R>
  : S extends `${infer L}${Whitespace}`
  ? Trim<L>
  : S;
```

## المراجع

- [Union Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#union-types)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive conditional types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)

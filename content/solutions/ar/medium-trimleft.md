---
id: 106
title: Trim Left
lang: ar
level: medium
tags: template-literal
origin: ghaiklor
---

## التحدي

نفّذ `TrimLeft<T>` الذي يأخذ نوع سلسلة محددًا ويعيد سلسلة جديدة بعد إزالة المسافات البيضاء من بدايتها.

على سبيل المثال

```ts
type trimmed = TrimLeft<'  Hello World  '> // expected to be 'Hello World  '
```

## الحل

عندما تحتاج إلى العمل مع سلاسل القوالب في الأنواع عليك استخدام [أنواع القوالب الحرفية](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types). فهي تتيح نمذجة السلاسل في نظام الأنواع.

لدينا هنا حالتان: السلسلة التي فيها مسافات على اليسار والسلسلة الخالية منها. إذا كانت لدينا مسافة فعلينا استنتاج الجزء الآخر من السلسلة والتحقق من المسافات فيه من جديد. وإلا نعيد الجزء المستنتج دون تغيير.

لنكتب نوعًا شرطيًا لنتمكن من استخدام استنتاج الأنواع ونجمعه مع أنواع القوالب الحرفية:

```ts
type TrimLeft<S> = S extends ` ${infer T}` ? TrimLeft<T> : S;
```

اتضح أن هذا ليس الحل. فبعض الاختبارات لا تنجح. وذلك لأننا لا نعالج الأسطر الجديدة وحروف الجدولة. لنصلح ذلك باستبدال المسافة باتحاد الثلاثة:

```ts
type TrimLeft<S> = S extends `${" " | "\n" | "\t"}${infer T}` ? TrimLeft<T> : S;
```

## المراجع

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)

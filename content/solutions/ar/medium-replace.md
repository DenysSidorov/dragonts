---
id: 116
title: Replace
lang: ar
level: medium
tags: template-literal
origin: ghaiklor
---

## التحدي

نفّذ `Replace<S, From, To>` الذي يستبدل السلسلة `From` بـ `To` مرة واحدة في السلسلة المعطاة `S`

على سبيل المثال

```ts
type replaced = Replace<'types are fun!', 'fun', 'awesome'> // expected to be 'types are awesome!'
```

## الحل

لدينا سلسلة مدخلة `S` علينا أن نجد فيها تطابق `From` ونستبدله بـ `To`. ومعناه أن علينا تقسيم السلسلة إلى ثلاثة أجزاء واستنتاج كل منها.

لنبدأ بذلك. نستنتج الجزء الأيسر من السلسلة حتى العثور على `From`، ثم `From` نفسه، وكل ما بعده كجزء أيمن:

```ts
type Replace<
  S,
  From extends string,
  To,
> = S extends `${infer L}${From}${infer R}` ? S : S;
```

إذا نجح الاستنتاج فقد عُثر على `From` ولدينا أجزاء السلسلة المحيطة. لذلك يمكننا إعادة نوع قالب حرفي جديد ببناء تلك الأجزاء واستبدال التطابق:

```ts
type Replace<
  S,
  From extends string,
  To extends string,
> = S extends `${infer L}${From}${infer R}` ? `${L}${To}${R}` : S;
```

يعمل الحل دون أي مشكلات ما عدا الحالة التي يكون فيها `From` سلسلة فارغة. في هذه الحالة لن يستنتج TypeScript الأجزاء. ولإصلاح ذلك نضيف الحالة الحدّية للسلسلة الفارغة:

```ts
type Replace<
  S extends string,
  From extends string,
  To extends string,
> = From extends ""
  ? S
  : S extends `${infer L}${From}${infer R}`
  ? `${L}${To}${R}`
  : S;
```

## المراجع

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)

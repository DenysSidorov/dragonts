---
id: 119
title: ReplaceAll
lang: ar
level: medium
tags: template-literal
origin: ghaiklor
---

## التحدي

نفّذ `ReplaceAll<S, From, To>` الذي يستبدل كل السلاسل الجزئية `From` بـ `To` في السلسلة المعطاة `S`

على سبيل المثال

```ts
type replaced = ReplaceAll<'t y p e s', ' ', ''> // expected to be 'types'
```

## الحل

سنبني هذا الحل على أساس حل النوع [`Replace`](./medium-replace.md).

يجب تقسيم السلسلة المدخلة `S` إلى ثلاثة أجزاء. الجزء الأيسر قبل `From`، و `From` نفسه، والجزء الأيمن بعد `From`. يمكننا فعل ذلك بالأنواع الشرطية والاستنتاج.

بعد استنتاج السلسلة ومعرفة الأجزاء يمكننا إعادة نوع قالب حرفي جديد مبني من تلك الأجزاء ومن `To` المطلوب:

```ts
type ReplaceAll<
  S extends string,
  From extends string,
  To extends string,
> = From extends ""
  ? S
  : S extends `${infer L}${From}${infer R}`
  ? `${L}${To}${R}`
  : S;
```

سيستبدل هذا الحل تطابقًا واحدًا، لكن علينا استبدال كل التطابقات. ويمكن تحقيق ذلك بسهولة بتمرير سلسلتنا الجديدة كمعامل إلى النوع نفسه (ذاتيًا):

```ts
type ReplaceAll<
  S extends string,
  From extends string,
  To extends string,
> = From extends ""
  ? S
  : S extends `${infer L}${From}${infer R}`
  ? ReplaceAll<`${L}${To}${R}`, From, To>
  : S;
```

لكن قد تُستبدل الحروف بطريقة غير متوقعة في الاستدعاءات الذاتية التالية. مثلًا، سيؤدي استدعاء `ReplaceAll<"fooo", "fo", "f">` إلى `foo -> fo -> f`. لذلك علينا تتبّع السلسلة السابقة:

```typescript
type ReplaceAll<
  S extends string,
  From extends string,
  To extends string,
  Before extends string = "",
> = From extends ""
  ? S
  : S extends `${Before}${infer L}${From}${infer R}`
  ? ReplaceAll<`${Before}${L}${To}${R}`, From, To, `${Before}${L}${To}`>
  : S;
```

## المراجع

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)

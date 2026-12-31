---
id: 2693
title: EndsWith
lang: ar
level: medium
tags: template-literal
origin: ghaiklor
---

## التحدي

نفّذ `EndsWith<T, U>` الذي يأخذ نوعي سلسلة محددين ويخبر هل ينتهي `T` بـ `U`

على سبيل المثال:

```typescript
type a = EndsWith<'abc', 'bc'> // expected to be true
type b = EndsWith<'abc', 'abc'> // expected to be true
type c = EndsWith<'abc', 'd'> // expected to be false
```

## الحل

هذا التحدي في فئة medium مع أنني لا أظن أنه ينبغي أن يكون هناك. إنه أقرب إلى المستوى السهل منه إلى المتوسط. لكن من أنا لأحكم.

علينا التحقق من أن السلسلة تنتهي بالسلسلة المحددة. من الواضح أن أنواع القوالب الحرفية ستفيدنا.

لنبدأ بنوع قالب حرفي يمثل أي سلسلة. لا يهمنا محتواها الآن، لذلك يمكننا ترك النوع `any` هنا:

```typescript
type EndsWith<T extends string, U extends string> = T extends `${any}`
  ? never
  : never;
```

في هذه الصيغة نقول “أيها المترجم، تحقق من أن النوع الحرفي للسلسلة `T` يوسّع النوع `any`”. وهذا صحيح، إنه يوسّعه.

والآن لنضف السلسلة الجزئية التي علينا التحقق منها. نمرر السلسلة الجزئية عبر معامل النوع `U` وعلينا أن نرى هل هي في نهاية السلسلة. فليكن كذلك:

```typescript
type EndsWith<T extends string, U extends string> = T extends `${any}${U}`
  ? never
  : never;
```

باستخدام هذه البنية نتحقق من أن السلسلة تبدأ بأي شيء لكنها تنتهي بـ `U`، بهذه البساطة. لم يبقَ إلا إعادة أنواع منطقية حرفية حسب النتيجة:

```typescript
type EndsWith<T extends string, U extends string> = T extends `${any}${U}`
  ? true
  : false;
```

## المراجع

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)

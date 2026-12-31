---
id: 13
title: Hello, World
lang: ar
level: warm
tags: warm-up
origin: ghaiklor
---

## التحدي

مرحبًا يا عالم!

في Type Challenges نستخدم نظام الأنواع نفسه للتحقق.

في هذا التحدي عليك تغيير الكود التالي حتى تنجح الاختبارات (بلا أخطاء في الأنواع).

```ts
// expected to be string
type HelloWorld = any
```

```ts
// you should make this work
type test = Expect<Equal<HelloWorld, string>>
```

اضغط الزر `Take the Challenge` لتبدأ كتابة الكود! برمجة ممتعة!

## الحل

هذا تحدي إحماء لتتعرف على ساحة التجربة وكيفية حل التحديات وغير ذلك. وما علينا فعله هنا حرفيًا هو وضع النوع `string` بدلًا من `any`:

```ts
type HelloWorld = string;
```

## المراجع

- [Typed JavaScript at Any Scale](https://www.typescriptlang.org)
- [The TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html)
- [TypeScript for Java/C# Programmers](https://www.typescriptlang.org/docs/handbook/typescript-in-5-minutes-oop.html)
- [TypeScript for Functional Programmers](https://www.typescriptlang.org/docs/handbook/typescript-in-5-minutes-func.html)

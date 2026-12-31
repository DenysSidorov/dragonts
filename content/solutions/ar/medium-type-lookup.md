---
id: 62
title: Type Lookup
lang: ar
level: medium
tags: union map
origin: ghaiklor
---

## التحدي

قد ترغب أحيانًا في البحث عن نوع داخل اتحاد بحسب سماته.

في هذا التحدي نريد الحصول على النوع المقابل بالبحث عن الحقل المشترك `type` في الاتحاد `Cat | Dog`. بعبارة أخرى، نتوقع أن نحصل على `Dog` من `LookUp<Dog | Cat, 'dog'>` وعلى `Cat` من `LookUp<Dog | Cat, 'cat'>` في المثال التالي.

```ts
interface Cat {
  type: 'cat'
  breeds: 'Abyssinian' | 'Shorthair' | 'Curl' | 'Bengal'
}

interface Dog {
  type: 'dog'
  breeds: 'Hound' | 'Brittany' | 'Bulldog' | 'Boxer'
  color: 'brown' | 'white' | 'black'
}

type MyDogType = LookUp<Cat | Dog, 'dog'> // expected to be `Dog`
```

## الحل

ظننت في البداية أنه سيكون حلًا ضخمًا فيه الكثير من الشروحات، لكن اتضح أنه لا شيء استثنائيًا فيه.

نعرف [الأنواع الشرطية](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-2-8.html#conditional-types) في TypeScript، ونعرف أنها تتيح لنا التحقق من أن النوع قابل للإسناد إلى تخطيط معين (إن جاز التعبير).

لنتحقق مما إذا كان `U` قابلًا للإسناد إلى `{ type: T }`:

```ts
type LookUp<U, T> = U extends { type: T } ? U : never;
```

وبالمناسبة، من الجدير بالذكر أن الأنواع الشرطية في TypeScript [توزيعية](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-2-8.html#distributive-conditional-types). لذلك سيُفحص كل عنصر من الاتحاد بشرطنا.

## المراجع

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Distributive Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#distributive-conditional-types)

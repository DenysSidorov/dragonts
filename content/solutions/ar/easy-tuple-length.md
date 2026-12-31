---
id: 18
title: Length of Tuple
lang: ar
level: easy
tags: tuple
origin: ghaiklor
---

## التحدي

لديك tuple، والمطلوب إنشاء نوع عام `Length` يعطي طوله

على سبيل المثال:

```ts
type tesla = ['tesla', 'model 3', 'model X', 'model Y']
type spaceX = ['FALCON 9', 'FALCON HEAVY', 'DRAGON', 'STARSHIP', 'HUMAN SPACEFLIGHT']

type teslaLength = Length<tesla>  // expected 4
type spaceXLength = Length<spaceX> // expected 5
```

## الحل

نعرف أننا نستطيع استخدام الخاصية `length` للحصول على طول المصفوفة في JavaScript. ويمكننا فعل الشيء نفسه في الأنواع:

```ts
type Length<T extends any> = T["length"];
```

لكن بهذه الطريقة سنحصل على خطأ الترجمة `Type 'length' cannot be used to index type 'T'.`. يمكننا أن نعطي TypeScript تلميحًا ونخبره بأن معامل النوع المدخل يملك الخاصية `length`:

```ts
type Length<T extends { length: number }> = T["length"];
```

لكن في هذه الحالة يطابق T المصفوفات والسلاسل النصية معًا. لنتحقق بدلًا من ذلك من أن T مصفوفة هكذا:

```ts
type Length<T extends readonly any[]> = T["length"];
```

## المراجع

- [Indexed Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)

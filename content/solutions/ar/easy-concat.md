---
id: 533
title: Concat
lang: ar
level: easy
tags: array
origin: ghaiklor
---

## التحدي

نفّذ دالة JavaScript المسماة `Array.concat` في نظام الأنواع. يأخذ النوع وسيطين. ويجب أن يكون الناتج مصفوفة جديدة تضم المدخلات بالترتيب من اليسار إلى اليمين

على سبيل المثال:

```ts
type Result = Concat<[1], [2]> // expected to be [1, 2]
```

## الحل

عند العمل مع المصفوفات في TypeScript كثيرًا ما تفيد أنواع tuple المتغيرة (variadic) في حالات معينة. فهي تتيح لنا النشر العام (generic spread). سأحاول التوضيح، فتابع معي.

لأعرض لك تنفيذ ضم مصفوفتين في JavaScript:

```js
function concat(arr1, arr2) {
  return [...arr1, ...arr2];
}
```

يمكننا استخدام عامل النشر لنأخذ كل شيء من `arr1` ونضعه في مصفوفة أخرى. ويمكننا فعل الشيء نفسه مع `arr2`. الفكرة الأساسية هنا أنه يمر على عناصر المصفوفة أو الـ tuple ويضعها حيث استُخدم عامل النشر.

تتيح لنا أنواع tuple المتغيرة تمثيل السلوك نفسه في نظام الأنواع. إذا أردنا ضم مصفوفتين عامتين فيمكننا إعادة المصفوفة الجديدة التي تقف فيها المصفوفتان خلف عامل النشر:

```ts
type Concat<T, U> = [...T, ...U];
```

لكننا نحصل على الخطأ “A rest element type must be an array type.”. لنصلح ذلك بإخبار المترجم أن هذه الأنواع مصفوفات:

```ts
type Concat<T extends unknown[], U extends unknown[]> = [...T, ...U];
```

## المراجع

- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)

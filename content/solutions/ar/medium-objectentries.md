---
id: 2946
title: ObjectEntries
lang: ar
level: medium
tags: object-keys
origin: ghaiklor
---

## التحدي

نفّذ نسخة الأنواع من `Object.entries`

على سبيل المثال

```typescript
interface Model {
  name: string;
  age: number;
  locations: string[] | null;
}
type modelEntries = ObjectEntries<Model> // ['name', string] | ['age', number] | ['locations', string[] | null];
```

## الحل

بالنظر إلى المسألة تخطر بالبال فكرة استخدام [نوع mapped](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html) للمرور على كل مفتاح في الكائن وتوليد `[key, typeof key]` لكل مفتاح.

```ts
type ObjectEntries<T> = { [P in keyof T]: [P, T[P]] };
// { key: [key, typeof key], ... }
```

وأخيرًا، ولتحويل النوع المولَّد إلى اتحاد، سنلحق `keyof T` في النهاية فحسب.

```ts
type ObjectEntries<T> = { [P in keyof T]: [P, T[P]] }[keyof T];
// [key, typeof key] | ...
```

قد تسأل كيف يؤدي إلحاق `keyof T` إلى توليد اتحاد؟ لنفترض أن لديك الكائن التالي:

```ts
const obj = {
  foo: "bar",
};
```

يمكنك الوصول إلى الخاصية `foo` إما بعامل النقطة (`obj.foo`) أو بالأقواس المربعة (`obj["foo"]`).

نستخدم الحيلة نفسها في الحل أعلاه. وبما أن `keyof T` يمكن أن يكون أي مفتاح في `T`، يولّد TypeScript كل النتائج الممكنة ويحوّلها إلى نوع اتحاد.

بالعودة إلى مسألتنا، اجتزنا بعض الاختبارات. وإذا نظرنا بدقة إلى الاختبارات التي تفشل نستنتج ما يلي:

- علينا جعل كل المفاتيح الاختيارية مطلوبة. ويمكن فعل ذلك باستخدام "Mapping Modifier".
- يضيف النوع `Partial` القيمة undefined إلى النوع، فعلينا أخذ ذلك في الحسبان.

```ts
type HandleUndefined<F, S extends keyof F> = F[S] extends infer R | undefined
  ? R
  : F[S];
type ObjectEntries<T> = {
  [P in keyof T]-?: [P, HandleUndefined<T, P>];
}[keyof T];
```

## المراجع

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Mapping Modifiers](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html#mapping-modifiers)

---
id: 5821
title: MapTypes
lang: ar
level: medium
tags: map object utils
origin: ghaiklor
---

## التحدي

نفّذ `MapTypes<T, R>` الذي يحوّل الأنواع في الكائن T إلى أنواع أخرى يعرّفها النوع R ذو البنية التالية

```ts
type StringToNumber = {
  mapFrom: string; // value of key which value is string
  mapTo: number; // will be transformed for number
}
```

### مثال:

```ts
type StringToNumber = { mapFrom: string; mapTo: number;}
MapTypes<{iWillBeANumberOneDay: string}, StringToNumber> // gives { iWillBeANumberOneDay: number; }
```

انتبه إلى أن المستخدم قد يوفّر اتحاد أنواع:

```ts
type StringToNumber = { mapFrom: string; mapTo: number;}
type StringToDate = { mapFrom: string; mapTo: Date;}
MapTypes<{iWillBeNumberOrDate: string}, StringToDate | StringToNumber> // gives { iWillBeNumberOrDate: number | Date; }
```

إذا لم يكن النوع موجودًا في خريطتنا فاتركه كما كان:

```ts
type StringToNumber = { mapFrom: string; mapTo: number;}
MapTypes<{iWillBeANumberOneDay: string, iWillStayTheSame: Function}, StringToNumber> // // gives { iWillBeANumberOneDay: number, iWillStayTheSame: Function }
```

## الحل

في التحدي أنواع كائنات، ومعناه أن أنواع mapped ستستخدم! علينا المرور على الكائن وتحويل أنواع القيم من نوع إلى آخر.

نبدأ بالحالة الفارغة للنوع الذي علينا تنفيذه:

```typescript
type MapTypes<T, R> = any;
```

يحتوي معامل النوع `T` على نوع الكائن الذي علينا تحويله، ويحتوي `R` على قاعدة التحويل. لنعرّف واجهة قاعدة التحويل كقيد عام على معامل النوع `R`:

```typescript
type MapTypes<T, R extends { mapFrom: unknown; mapTo: unknown }> = any;
```

قبل إجراء أي تحويل لنبدأ بنوع mapped بسيط ينسخ النوع المدخل `T`:

```typescript
type MapTypes<T, R extends { mapFrom: unknown; mapTo: unknown }> = {
  [P in keyof T]: T[P];
};
```

والآن بوجود نوع “ينسخ” نوع الكائن يمكننا البدء بإضافة بعض التحويل. لنتحقق أولًا من أن نوع القيمة يطابق نوع `mapFrom` وفق مواصفات التحدي:

```typescript
type MapTypes<T, R extends { mapFrom: unknown; mapTo: unknown }> = {
  [P in keyof T]: T[P] extends R["mapFrom"] ? never : never;
};
```

في حال التطابق علينا استبدال نوع القيمة بالنوع من `mapTo`:

```typescript
type MapTypes<T, R extends { mapFrom: unknown; mapTo: unknown }> = {
  [P in keyof T]: T[P] extends R["mapFrom"] ? R["mapTo"] : never;
};
```

وإلا فوفق المواصفات علينا إعادة نوع القيمة دون تحويل:

```typescript
type MapTypes<T, R extends { mapFrom: unknown; mapTo: unknown }> = {
  [P in keyof T]: T[P] extends R["mapFrom"] ? R["mapTo"] : T[P];
};
```

عند هذه النقطة تنجح كل الاختبارات ما عدا الاختبار المتعلق بالاتحاد. تنص مواصفات التحدي على أنه يمكن تحديد التحويلات كاتحاد من الكائنات.

لذلك علينا المرور على التحويلات نفسها أيضًا. ولفعل ذلك يمكننا البدء باستبدال `R['mapTo']` بنوع شرطي. الأنواع الشرطية في TypeScript توزيعية، أي أنها تمر على كل عنصر في الاتحاد. لكن ذلك ينطبق فقط على النوع الموجود في بداية النوع الشرطي. لذلك نبدأ بمعامل النوع `R` ونتحقق من التطابق مع نوع القيمة:

```typescript
type MapTypes<T, R extends { mapFrom: unknown; mapTo: unknown }> = {
  [P in keyof T]: T[P] extends R["mapFrom"]
    ? R extends { mapFrom: T[P] }
      ? never
      : never
    : T[P];
};
```

تمر الأنواع الشرطية التوزيعية على `R`، وإذا كان في أي مكان تطابق مع نوع القيمة `T[P]` نعيد التحويل:

```typescript
type MapTypes<T, R extends { mapFrom: unknown; mapTo: unknown }> = {
  [P in keyof T]: T[P] extends R["mapFrom"]
    ? R extends { mapFrom: T[P] }
      ? R["mapTo"]
      : never
    : T[P];
};
```

## المراجع

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Generic Constraints](https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-constraints)
- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Indexed Access Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)

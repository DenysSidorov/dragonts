---
id: 2595
title: PickByType
lang: ar
level: medium
tags: object
origin: ghaiklor
---

## التحدي

اختر من `T` مجموعة الخصائص التي يمكن إسناد نوعها إلى `U`.

على سبيل المثال

```typescript
type OnlyBoolean = PickByType<{
  name: string
  count: number
  isReadonly: boolean
  isEnable: boolean
}, boolean> // { isReadonly: boolean; isEnable: boolean; }
```

## الحل

في هذا التحدي علينا المرور على الكائن وترشيح الحقول القابلة للإسناد إلى `U` فقط. من الواضح أن علينا البدء بأنواع mapped.

لنبدأ إذًا بإنشاء كائن ينسخ كل المفاتيح من `T`:

```typescript
type PickByType<T, U> = { [P in keyof T]: T[P] };
```

أولًا، حصلنا على كل المفاتيح من `T` ومررنا عليها. في كل دورة يسند TypeScript المفتاح إلى النوع `P`. وبوجود المفتاح يمكننا الحصول على نوع القيمة باستخدام نوع البحث `T[P]`.

والآن، بتطبيق مرشّح على هذا المرور سنتمكن من الحصول على القابل للإسناد إلى `U` فقط. وعندما أقول “مرشّح” فإنني أقصد إعادة تعيين المفاتيح في حالتنا. يمكننا تطبيق إعادة تعيين المفتاح والتحقق مما إذا كان المفتاح هو ما نحتاج إليه:

```typescript
type PickByType<T, U> = {
  [P in keyof T as T[P] extends U ? never : never]: T[P];
};
```

لاحظ الكلمة المفتاحية `as`، فهي تدل على بدء إعادة تعيين المفتاح. بعد هذه الكلمة يمكننا كتابة نوع شرطي للتحقق من نوع القيمة. إذا كان نوع القيمة قابلًا للإسناد إلى النوع `U` نعيد المفتاح كما هو دون تغيير. لكن إذا لم يكن نوع القيمة قابلًا للإسناد إلى `U` نترك `never`:

```typescript
type PickByType<T, U> = { [P in keyof T as T[P] extends U ? P : never]: T[P] };
```

وهكذا صنعنا نوعًا يرشّح المفاتيح بحسب نوع قيمتها.

## المراجع

- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Key remapping via as](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html#key-remapping-via-as)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [keyof and Lookup Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-2-1.html#keyof-and-lookup-types)

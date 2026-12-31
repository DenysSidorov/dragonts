---
id: 2852
title: OmitByType
lang: ar
level: medium
tags: object
origin: ghaiklor
---

## التحدي

اختر من `T` مجموعة الخصائص التي لا يمكن إسناد نوعها إلى `U`.

على سبيل المثال

```typescript
type OmitBoolean = OmitByType<{
  name: string
  count: number
  isReadonly: boolean
  isEnable: boolean
}, boolean> // { name: string; count: number }
```

## الحل

يعطينا مثال هذا التحدي تلميحًا بأننا نحتاج إلى العمل مع أنواع mapped. علينا بناء نوع كائن من آخر، بحيث يكون مجموعة جزئية من الأول.

سنبدأ بالحالة الفارغة للنوع الذي علينا تنفيذه:

```typescript
type OmitByType<T, U> = any;
```

بما أن المهمة هي إنشاء مجموعة جزئية، لنبدأ بإنشاء نسخة من الكائن كله. إنه تنفيذ كلاسيكي بأنواع mapped:

```typescript
type OmitByType<T, U> = { [P in keyof T]: T[P] };
```

يجري هنا المرور على كل الخصائص من معامل النوع `T` ووضعها في نوع الكائن الجديد. وبهذا نحصل على نسخة.

والآن علينا ترشيح بعض الخصائص بطريقة ما. ولتحقيق ذلك يمكننا استخدام إعادة التعيين. علينا التحقق مما إذا كان نوع القيمة يطابق النوع المحدد:

```typescript
type OmitByType<T, U> = {
  [P in keyof T as T[P] extends U ? never : never]: T[P];
};
```

إذا طابق نوع القيمة معامل النوع `U` فعلينا إعادة النوع `never`. فلن تظهر الخاصية التي لها هذا النوع في الكائن الجديد. لكن إذا لم تتطابق الأنواع فعلينا إعادة الخاصية كما هي:

```typescript
type OmitByType<T, U> = { [P in keyof T as T[P] extends U ? never : P]: T[P] };
```

## المراجع

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Key Remapping via as](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html#key-remapping-via-as)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)

---
id: 527
title: Append to Object
lang: ar
level: medium
tags: object-keys
origin: ghaiklor
---

## التحدي

نفّذ نوعًا يضيف حقلًا جديدًا إلى الواجهة. يأخذ النوع ثلاثة وسائط. ويجب أن يكون الناتج كائنًا فيه الحقل الجديد.

على سبيل المثال

```ts
type Test = { id: '1' }
type Result = AppendToObject<Test, 'value', 4> // expected to be { id: '1', value: 4 }
```

## الحل

عندما نغيّر الكائنات أو الواجهات في TypeScript تفيد عادةً أنواع التقاطع. وهذا التحدي ليس استثناءً. حاولت كتابة نوع يأخذ `T` كله مع كائن فيه خاصية جديدة:

```typescript
type AppendToObject<T, U, V> = T & { [P in U]: V };
```

للأسف لا يُرضي هذا الحل الاختبارات. فهي تتوقع نوعًا مسطّحًا لا تقاطعًا. لذلك علينا إعادة نوع كائن فيه كل الخصائص مع خاصيتنا الجديدة. سأبدأ بالمرور على خصائص `T`:

```typescript
type AppendToObject<T, U, V> = { [P in keyof T]: T[P] };
```

والآن علينا إضافة خاصيتنا الجديدة `U` إلى خصائص `T`. الحيلة سهلة: لا شيء يمنعك من تمرير اتحاد إلى العامل `in`:

```typescript
type AppendToObject<T, U, V> = { [P in keyof T | U]: T[P] };
```

بهذه الطريقة نحصل على كل الخصائص من `T` مع الخاصية من `U`، وهذا بالضبط ما نحتاج إليه. لنصلح الآن بعض الأخطاء الصغيرة بإضافة قيد على `U`:

```typescript
type AppendToObject<T, U extends string, V> = { [P in keyof T | U]: T[P] };
```

الشيء الوحيد الذي لا يستطيع TypeScript معالجته الآن هو أن `P` قد لا يكون في `T`، لأن `P` اتحاد `T` و `U`. علينا معالجة هذه الحالة والتحقق: إذا كان `P` من `T` نأخذ `T[P]`، وإلا نمرر `V`:

```typescript
type AppendToObject<T, U extends string, V> = {
  [P in keyof T | U]: P extends keyof T ? T[P] : V;
};
```

## المراجع

- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Union Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#union-types)

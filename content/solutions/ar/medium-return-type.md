---
id: 2
title: Get Return Type
lang: ar
level: medium
tags: infer built-in
origin: ghaiklor
---

## التحدي

نفّذ النوع العام المدمج `ReturnType<T>` دون استخدامه.

على سبيل المثال

```ts
const fn = (v: boolean) => {
  if (v)
    return 1
  else
    return 2
}

type a = MyReturnType<typeof fn> // should be "1 | 2"
```

## الحل

القاعدة العامة لمتى تستخدم [استنتاج الأنواع في الأنواع الشرطية](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types) هي عندما لا تكون متأكدًا من النوع الذي يجب أن يكون هناك. وهذه هي الحالة بالضبط في هذا التحدي. لا نعرف نوع إرجاع الدالة، لكن مهمتنا هي الحصول عليه.

لدينا دالة تبدو مثل `() => void` في نظام الأنواع. لكننا لا نعرف ما الذي يجب أن يكون مكان `void`. لذلك لنستبدله بـ `infer R`، وستكون هذه أول خطوة نحو الحل:

```ts
type MyReturnType<T> = T extends () => infer R ? R : T;
```

إذا كان نوعنا `T` قابلًا للإسناد إلى الدالة نستنتج نوع إرجاعها ونعيده، وإلا نعيد `T` نفسه. الأمر مباشر.

مشكلة هذا الحل أننا إذا مررنا دالة لها معاملات فلن تكون قابلة للإسناد إلى نوعنا `() => infer R`.

لنوضح أننا نستطيع قبول أي معاملات ولا يهمنا ما هي بإضافة `...args: any[]`:

```ts
type MyReturnType<T> = T extends (...args: any[]) => infer R ? R : T;
```

## المراجع

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)

---
id: 28333
title: PublicType
lang: ar
level: medium
tags: template-literal mapped-type
origin: ghaiklor
---

## التحدي

احذف المفاتيح التي تبدأ بـ `_` من النوع المعطى `T`.

## الحل

علينا هنا إعادة نوع كائن جديد لكن دون المفاتيح التي على شكل `_key`. وهذا تلميح إلى استخدام [أنواع mapped](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html). علينا المرور على كل خاصية في الكائن والتحقق مما إذا كانت على شكل `_key`. إذا كان الأمر كذلك فاحذف الخاصية.

لنبدأ باللبنة الأساسية ونبني الكائن نفسه:

```ts
type PublicType<T extends object> = { [P in keyof T]: T[P] };
```

هنا نمر على كل المفاتيح في `T`، ونضعها في النوع `P` ونجعلها مفتاحًا في نوع الكائن الجديد، بينما يكون نوع القيمة هو النوع من `T[P]`.

بهذه الطريقة نمر على كل المفاتيح، لكن علينا استبعاد ما لا يهمنا منها. ولتحقيق ذلك يمكننا [إعادة تعيين نوع المفتاح باستخدام صيغة “as”](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#key-remapping-in-mapped-types) واستخدام [صيغة القوالب الحرفية](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types) للتحقق مما إذا كان المفتاح يبدأ بـ `_`:

```ts
type PublicType<T extends object> = {
  [P in keyof T as P extends `_${any}` ? never : P]: T[P];
};
```

نمر على كل خصائص `T`، وإذا كانت الخاصية على شكل `_ + K` نعيد النوع `never` مفتاحًا لها، وإلا نعيد المفتاح نفسه. وبهذا نرشّح الخصائص ونحصل على نوع الكائن المطلوب.

## المراجع

- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Index Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Key remapping in mapped types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#key-remapping-in-mapped-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)

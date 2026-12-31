---
id: 3
title: Omit
lang: ar
level: medium
tags: union built-in
origin: ghaiklor
---

## التحدي

نفّذ النوع العام المدمج `Omit<T, K>` دون استخدامه.

يبني نوعًا بأخذ كل خصائص `T` ثم إزالة `K`

على سبيل المثال

```ts
interface Todo {
  title: string
  description: string
  completed: boolean
}

type TodoPreview = MyOmit<Todo, 'description' | 'title'>

const todo: TodoPreview = {
  completed: false,
}
```

## الحل

علينا هنا إعادة نوع كائن جديد لكن دون المفاتيح المحددة. من الواضح أنه تلميح إلى استخدام [أنواع mapped](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html). علينا المرور على كل خاصية في الكائن وبناء نوع جديد.

لنبدأ باللبنة الأساسية ونبني الكائن نفسه:

```ts
type MyOmit<T, K> = { [P in keyof T]: T[P] };
```

هنا نمر على كل المفاتيح في `T`، ونضعها في النوع `P` ونجعلها مفتاحًا في نوع الكائن الجديد، بينما يكون نوع القيمة هو النوع من `T[P]`.

بهذه الطريقة نمر على كل المفاتيح، لكن علينا استبعاد ما لا يهمنا منها. ولتحقيق ذلك يمكننا [إعادة تعيين نوع المفتاح باستخدام صيغة “as”](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#key-remapping-in-mapped-types):

```ts
type MyOmit<T, K> = { [P in keyof T as P extends K ? never : P]: T[P] };
```

نمر على كل خصائص `T`، وإذا كانت الخاصية في الاتحاد `K` نعيد النوع “never” مفتاحًا لها، وإلا نعيد المفتاح نفسه. وبهذا نرشّح الخصائص ونحصل على نوع الكائن المطلوب.

## المراجع

- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Index Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Key remapping in mapped types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#key-remapping-in-mapped-types)

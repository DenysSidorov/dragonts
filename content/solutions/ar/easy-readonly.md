---
id: 7
title: Readonly
lang: ar
level: easy
tags: built-in readonly object-keys
origin: ghaiklor
---

## التحدي

نفّذ النوع العام المدمج `Readonly<T>` دون استخدامه.

يبني نوعًا تكون فيه كل خصائص T للقراءة فقط (readonly)، أي لا يمكن إعادة إسناد خصائص النوع الناتج.

على سبيل المثال:

```ts
interface Todo {
  title: string
  description: string
}

const todo: MyReadonly<Todo> = {
  title: "Hey",
  description: "foobar"
}

todo.title = "Hello" // Error: cannot reassign a readonly property
todo.description = "barFoo" // Error: cannot reassign a readonly property
```

## الحل

علينا جعل كل خصائص الكائن للقراءة فقط. لذلك علينا المرور على كل الخصائص وإضافة مُعدِّل إليها.

سنستخدم هنا [نوع mapped](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html) المعتاد، لا شيء معقدًا. نأخذ مفتاح كل خاصية في النوع ونضيف إليه المُعدِّل `readonly`:

```ts
type MyReadonly<T> = { readonly [K in keyof T]: T[K] };
```

## المراجع

- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)

---
id: 9
title: Deep Readonly
lang: ar
level: medium
tags: readonly object-keys deep
origin: ghaiklor
---

## التحدي

نفّذ النوع العام `DeepReadonly<T>` الذي يجعل كل معاملات الكائن، ومعاملات كائناته الفرعية بشكل ذاتي، للقراءة فقط (readonly).

يمكنك في هذا التحدي افتراض أننا نتعامل مع الكائنات فقط. لا حاجة إلى مراعاة المصفوفات والدوال والأصناف وغيرها. ومع ذلك يمكنك أن تتحدى نفسك بتغطية أكبر عدد ممكن من الحالات.

على سبيل المثال:

```ts
type X = { 
  x: { 
    a: 1
    b: 'hi'
  }
  y: 'hey'
}

type Expected = { 
  readonly x: { 
    readonly a: 1
    readonly b: 'hi'
  }
  readonly y: 'hey' 
}

type Todo = DeepReadonly<X> // should be same as `Expected`
```

## الحل

في هذا التحدي علينا إنشاء النوع نفسه الموجود في [`Readonly<T>`](./easy-readonly.md). والفرق الوحيد أن علينا جعله ذاتي الاستدعاء.

لنبدأ بالطريقة الكلاسيكية وننفذ النوع المعتاد [`Readonly<T>`](./easy-readonly.md):

```ts
type DeepReadonly<T> = { readonly [P in keyof T]: T[P] };
```

لكن كما تعرف، لن يجعل هذا النوع كل شيء للقراءة فقط، بل الحقول غير العميقة فقط. والسبب أنه عندما لا يكون `T[P]` نوعًا بدائيًا بل كائنًا فإنه يمرره كما هو، دون جعل خصائصه للقراءة فقط.

لذلك علينا استبدال `T[P]` باستخدام ذاتي لـ `DeepReadonly<T>`. ولا تنسَ الحالة الأساسية عند استخدام الاستدعاء الذاتي.

الخوارزمية بسيطة. إذا كان `T[P]` كائنًا فإننا نتعمق مع `DeepReadonly`، وإلا نعيد `T[P]`:

```ts
type DeepReadonly<T> = {
  readonly [P in keyof T]: T[P] extends Record<string, unknown>
    ? DeepReadonly<T[P]>
    : T[P];
};
```

## المراجع

- [Index Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)

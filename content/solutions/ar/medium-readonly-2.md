---
id: 8
title: Readonly 2
lang: ar
level: medium
tags: readonly object-keys
origin: ghaiklor
---

## التحدي

نفّذ نوعًا عامًا `MyReadonly2<T, K>` يأخذ وسيطي نوع `T` و `K`.

يحدد `K` مجموعة خصائص `T` التي يجب جعلها Readonly. عند عدم توفير `K` يجب جعل كل الخصائص للقراءة فقط كما في `Readonly<T>` العادي.

على سبيل المثال

```ts
interface Todo {
  title: string
  description: string
  completed: boolean
}

const todo: MyReadonly2<Todo, 'title' | 'description'> = {
  title: "Hey",
  description: "foobar",
  completed: false,
}

todo.title = "Hello" // Error: cannot reassign a readonly property
todo.description = "barFoo" // Error: cannot reassign a readonly property
todo.completed = true // OK
```

## الحل

هذا التحدي تكملة لتحدي [`Readonly<T>`](./easy-readonly.md). كل شيء متشابه تقريبًا، باستثناء الحاجة إلى إضافة معامل نوع جديد `K` لنتمكن من جعل الخصائص المحددة بالضبط للقراءة فقط.

نبدأ بأبسط حل: الحالة التي يكون فيها `K` مجموعة فارغة، فلا يجب أن يصبح أي شيء للقراءة فقط. نعيد `T` فحسب:

```ts
type MyReadonly2<T, K> = T;
```

والآن علينا معالجة الحالة التي تُعطى فيها خاصية في `K`. نستفيد من العامل `&` ونصنع [تقاطع النوعين](https://www.typescriptlang.org/docs/handbook/2/objects.html#intersection-types): أحدهما `T` السابق، والآخر نوع بخصائص للقراءة فقط:

```ts
type MyReadonly2<T, K> = T & { readonly [P in K]: T[P] };
```

يبدو كأنه حل، لكننا نحصل على خطأ الترجمة: “Type ‘P’ cannot be used to index type ‘T’”. وهذا صحيح، لأننا لم نضع قيدًا على `K`. يجب أن يكون “أي مفتاح من `T`”:

```ts
type MyReadonly2<T, K extends keyof T> = T & { readonly [P in K]: T[P] };
```

هل يعمل؟ لا! لم نعالج الحالة التي لا يُحدَّد فيها `K` إطلاقًا. وهي الحالة التي يجب أن يتصرف فيها نوعنا كالنوع المعتاد `Readonly<T>`. ولإصلاح ذلك نقول إن معامل النوع `K` هو افتراضيًا “كل المفاتيح من `T`”:

```ts
type MyReadonly2<T, K extends keyof T = keyof T> = T & {
  readonly [P in K]: T[P];
};
```

لا يعمل الحل أعلاه في TypeScript 4.5+ لأن السلوك الأصلي كان خطأً برمجيًا في TypeScript مدرجًا في [microsoft/TypeScript#45122](https://github.com/microsoft/TypeScript/issues/45122) وأُصلح في [microsoft/TypeScript#45263](https://github.com/microsoft/TypeScript/pull/45263).

من الناحية المفاهيمية يعني التقاطع “و”، لذلك يجب أن يساوي `{readonly a: string} & {a: string}` النوع `{a: string}`، أي أن الخاصية `a` قابلة للقراءة والكتابة. أما قبل TypeScript 4.5 فكان سلوك TypeScript معاكسًا وغير صحيح، أي أن الخاصية في التقاطع الناتج كانت `readonly` إذا كانت `readonly` في بعض أعضائه. وهذا هو سبب عدم عمل الحل أعلاه.

لإصلاح ذلك نحذف المفاتيح:

```ts
type MyReadonly2<T, K extends keyof T = keyof T> = Omit<T, K> & {
  readonly [P in K]: T[P];
};
```

## المراجع

- [Intersection types](https://www.typescriptlang.org/docs/handbook/2/objects.html#intersection-types)
- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Index Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
- [Using type parameters in generic constraints](https://www.typescriptlang.org/docs/handbook/2/generics.html#using-type-parameters-in-generic-constraints)

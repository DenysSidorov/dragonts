---
id: 4
title: Pick
lang: ar
level: easy
tags: union built-in
origin: ghaiklor
---

## التحدي

نفّذ النوع العام المدمج `Pick<T, K>` دون استخدامه.

يبني نوعًا باختيار مجموعة الخصائص `K` من `T`

على سبيل المثال:

```ts
interface Todo {
  title: string
  description: string
  completed: boolean
}

type TodoPreview = MyPick<Todo, 'title' | 'completed'>

const todo: TodoPreview = {
    title: 'Clean room',
    completed: false,
}
```

## الحل

لحل هذا التحدي نحتاج إلى أنواع البحث (Lookup Types) وأنواع mapped (Mapped Types).

تتيح لنا أنواع البحث استخراج نوع من نوع آخر بالاسم. يشبه ذلك الحصول على قيمة من كائن باستخدام مفتاحها.

وتتيح لنا أنواع mapped تحويل كل خاصية في نوع إلى نوع جديد.

يمكنك قراءة المزيد عنها وفهم ما تفعله على موقع TypeScript: [أنواع البحث](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-2-1.html#keyof-and-lookup-types) و [أنواع mapped](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html).

والآن بعد أن عرفنا أن في TypeScript أنواع بحث وأنواع mapped، كيف ننفذ النوع المطلوب؟

علينا أن نأخذ كل شيء من الاتحاد `K`، ونمر عليه، ونعيد نوعًا جديدًا يتكون من تلك المفاتيح فقط. وهذا بالضبط ما تفعله أنواع mapped.

ستبقى أنواع القيم نفسها دون تغيير. لكن علينا أخذ أنواعها من النوع الأصلي، وهنا تفيد أنواع البحث:

```ts
type MyPick<T, K extends keyof T> = { [P in K]: T[P] };
```

نحن نقول “خذ كل شيء من `K`، وسمِّه `P`، واجعله مفتاحًا جديدًا في كائننا الجديد مع نوع قيمة مأخوذ من النوع المدخل”. يصعب فهم ذلك في البداية، فإذا لم تفهم شيئًا فحاول قراءة المعلومات مجددًا ورتّبها في ذهنك خطوة بخطوة.

## المراجع

- [Lookup Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-2-1.html#keyof-and-lookup-types)
- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Indexed Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)

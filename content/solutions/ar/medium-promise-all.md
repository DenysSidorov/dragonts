---
id: 20
title: Promise.all
lang: ar
level: medium
tags: array built-in
origin: ghaiklor
---

## التحدي

حدد أنواع الدالة `PromiseAll` التي تقبل مصفوفة من كائنات PromiseLike، ويجب أن تكون القيمة المُعادة `Promise<T>` حيث `T` هي مصفوفة النتائج المحلولة.

```ts
const promise1 = Promise.resolve(3);
const promise2 = 42;
const promise3 = new Promise<string>((resolve, reject) => {
  setTimeout(resolve, 100, 'foo');
});

// expected to be `Promise<[number, 42, string]>`
const p = PromiseAll([promise1, promise2, promise3] as const)
```

## الحل

تحدٍّ ممتع في رأيي. دعني أشرحه خطوة بخطوة.

نبدأ بأبسط حل: دالة تعيد `Promise<T>`. فعلينا في النهاية إعادة `Promise<T>` حيث `T` مصفوفة أنواع الـ promise المحلولة:

```ts
declare function PromiseAll<T>(values: T): Promise<T>;
```

والآن لنفكر كيف نحسب أنواع الـ promise المحلولة. نبدأ من حقيقة أن `values` مصفوفة. لنعبّر عن ذلك في أنواعنا. باستخدام [أنواع tuple المتغيرة](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types) يمكننا فكّ أنواعها، مما يسهّل العمل مع عناصرها:

```ts
declare function PromiseAll<T extends unknown[]>(values: [...T]): Promise<T>;
```

لدينا خطأ ترجمة “Argument of type ‘readonly [1, 2, 3]’ is not assignable to parameter of type ‘[1, 2, 3]’.“. والسبب أننا لم نتوقع وجود المُعدِّل `readonly` في المعامل `values`. لنصلح ذلك بإضافة المُعدِّل إلى معامل الدالة:

```ts
declare function PromiseAll<T extends unknown[]>(
  values: readonly [...T],
): Promise<T>;
```

يعمل الحل الآن في أحد الاختبارات. والسبب أن الاختبار لا يحتوي على promise. نحن نعيد `Promise<T>` حيث `T` مجرد مصفوفة من النوع نفسه في المعامل `values`. لكن بمجرد وجود `Promise` في المعامل `values` تسوء الأمور.

والسبب أننا لم نفكّ النوع من `Promise` بل أعدناه كما هو. لذلك علينا استبدال `T` بنوع شرطي يتحقق مما إذا كان العنصر `Promise` بالفعل. فإذا كان كذلك نعيد النوع الداخلي، وإلا نعيد النوع دون تغيير:

```ts
declare function PromiseAll<T extends unknown[]>(
  values: readonly [...T],
): Promise<T extends Promise<infer R> ? R : T>;
```

ما زال الحل لا يعمل لأن `T` ليس اتحادًا بل tuple. لذلك علينا المرور على كل عنصر في الـ tuple والتحقق مما إذا كانت القيمة `Promise`:

```ts
declare function PromiseAll<T extends unknown[]>(
  values: readonly [...T],
): Promise<{ [P in keyof T]: T[P] extends Promise<infer R> ? R : T[P] }>;
```

## المراجع

- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Index Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)

[الـ Currying](https://en.wikipedia.org/wiki/Currying) هو أسلوب لتحويل دالة تأخذ عدة وسائط إلى سلسلة من الدوال تأخذ كل منها وسيطًا واحدًا.

لكن في عملنا اليومي يشيع أيضًا currying للوسائط الديناميكية، مثل الواجهة `Function.bind(this, [...params])`.

```ts
const func = (a: number, b: number, c: number) => {
  return a + b + c
}

const bindFunc = func(null, 1, 2)

const result = bindFunc(3) // result: 6
```

لذلك، وبناءً على `Currying 1`، نحتاج إلى نسخة الوسائط الديناميكية:

```ts
const add = (a: number, b: number, c: number) => a + b + c
const three = add(1, 1, 1) 

const curriedAdd = DynamicParamsCurrying(add)
const six = curriedAdd(1, 2, 3)
const seven = curriedAdd(1, 2)(4)
const nine = curriedAdd(2)(3)(4)
```

في هذا التحدي قد تأخذ `DynamicParamsCurrying` دالة بلا وسائط أو بعدة وسائط، وعليك تحديد أنواعها بشكل صحيح. قد تقبل الدالة المُعادة وسيطًا واحدًا على الأقل. وعند استيفاء كل الوسائط يجب أن تعطي نوع الإرجاع للدالة الأصلية بشكل صحيح.

> يُنصح باستخدام TypeScript 4.0 في هذا التحدي

[الـ Currying](https://en.wikipedia.org/wiki/Currying) هو أسلوب لتحويل دالة تأخذ عدة وسائط إلى سلسلة من الدوال تأخذ كل منها وسيطًا واحدًا.

على سبيل المثال:

```ts
const add = (a: number, b: number) => a + b
const three = add(1, 2)

const curriedAdd = Currying(add)
const five = curriedAdd(2)(3)
```

قد تأخذ الدالة المُمررة إلى `Currying` عدة وسائط، وعليك تحديد أنواعها بشكل صحيح.

في هذا التحدي لا تقبل الدالة المحوّلة إلا وسيطًا واحدًا في كل مرة. وبعد تمرير كل الوسائط يجب أن تعيد نتيجتها.

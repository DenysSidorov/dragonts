الخيارات المتسلسلة شائعة الاستخدام في JavaScript. لكن عند الانتقال إلى TypeScript، هل يمكنك تحديد أنواعها بشكل صحيح؟

في هذا التحدي عليك تحديد نوع كائن أو صنف (كما تشاء) يوفّر دالتين `option(key, value)` و `get()`. في `option` يمكنك توسيع نوع الإعدادات الحالي بالمفتاح والقيمة المعطيين. ويجب أن نصل إلى النتيجة النهائية عبر `get`.

على سبيل المثال

```ts
declare const config: Chainable

const result = config
  .option('foo', 123)
  .option('name', 'type-challenges')
  .option('bar', { value: 'Hello World' })
  .get()

// expect the type of result to be:
interface Result {
  foo: number
  name: string
  bar: {
    value: string
  }
}
```

لا تحتاج إلى كتابة أي منطق js/ts لمعالجة المسألة، بل على مستوى الأنواع فقط.

يمكنك افتراض أن `key` لا يقبل إلا `string` وأن `value` يمكن أن يكون أي شيء، فمرّره كما هو. ولن يُمرر `key` نفسه مرتين.

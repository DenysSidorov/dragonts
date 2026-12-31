[الدالة `get` في lodash](https://lodash.com/docs/4.17.15#get) أداة مريحة للوصول إلى القيم المتداخلة في JavaScript. لكن عند الانتقال إلى TypeScript يؤدي استخدام دوال كهذه إلى فقدان معلومات الأنواع. مع ميزة [Template Literal Types](https://devblogs.microsoft.com/typescript/announcing-typescript-4-1-beta/#template-literal-types) القادمة في TS 4.1 يصبح تحديد أنواع `get` بشكل صحيح ممكنًا. هل يمكنك تنفيذها؟

على سبيل المثال،

```ts
type Data = {
  foo: {
    bar: {
      value: 'foobar',
      count: 6,
    },
    included: true,
  },
  hello: 'world'
}
  
type A = Get<Data, 'hello'> // 'world'
type B = Get<Data, 'foo.bar.count'> // 6
type C = Get<Data, 'foo.bar'> // { value: 'foobar', count: 6 }
```

الوصول إلى المصفوفات غير مطلوب في هذا التحدي.

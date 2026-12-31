نفّذ نوعًا يضيف حقلًا جديدًا إلى الواجهة. يأخذ النوع ثلاثة وسائط. ويجب أن يكون الناتج كائنًا فيه الحقل الجديد.

على سبيل المثال

```ts
type Test = { id: '1' }
type Result = AppendToObject<Test, 'value', 4> // expected to be { id: '1', value: 4 }
```

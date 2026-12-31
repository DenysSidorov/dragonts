نفّذ نوعًا يستخرج قيم الخاصية إلى الواجهة. يأخذ النوع وسيطين. ويجب أن يكون الناتج كائنًا فيه قيم الخاصية. وقيمة الخاصية كائن.

  على سبيل المثال

```ts
type Test = { id: '1', myProp: { foo: '2' }}
type Result = ExtractToObject<Test, 'myProp'> // expected to be { id: '1', foo: '2' }
```

实现一个类型，把某个属性的值提取到接口中。该类型接受两个参数，输出应为带有该属性值的对象。该属性的值本身是对象。

  例如

```ts
type Test = { id: '1', myProp: { foo: '2' }}
type Result = ExtractToObject<Test, 'myProp'> // expected to be { id: '1', foo: '2' }
```

プロパティの値をインターフェースに展開する型を実装してください。この型は 2 つの引数を取ります。出力は、そのプロパティの値を持つオブジェクトです。プロパティの値はオブジェクトです。

  例

```ts
type Test = { id: '1', myProp: { foo: '2' }}
type Result = ExtractToObject<Test, 'myProp'> // expected to be { id: '1', foo: '2' }
```

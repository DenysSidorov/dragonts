タプルの値からユニオン型を生成する`TupleToUnion<T>`を実装します。

例えば

```ts
type Arr = ['1', '2', '3']

type Test = TupleToUnion<Arr> // expected to be '1' | '2' | '3'
```

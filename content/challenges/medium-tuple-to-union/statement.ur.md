ایک جینرک `TupleToUnion<T>` بنائیں جو ٹپل کی قدروں کو ان کی یونین میں بدلے۔

مثال کے طور پر

```ts
type Arr = ['1', '2', '3']

type Test = TupleToUnion<Arr> // expected to be '1' | '2' | '3'
```

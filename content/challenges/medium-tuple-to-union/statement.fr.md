Implémentez un générique `TupleToUnion<T>` qui convertit les valeurs d’un tuple en une union de ces valeurs.

Par exemple

```ts
type Arr = ['1', '2', '3']

type Test = TupleToUnion<Arr> // expected to be '1' | '2' | '3'
```

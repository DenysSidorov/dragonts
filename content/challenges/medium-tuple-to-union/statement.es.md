Implementa un genérico `TupleToUnion<T>` que convierta los valores de una tupla en una unión de esos valores.

Por ejemplo

```ts
type Arr = ['1', '2', '3']

type Test = TupleToUnion<Arr> // expected to be '1' | '2' | '3'
```

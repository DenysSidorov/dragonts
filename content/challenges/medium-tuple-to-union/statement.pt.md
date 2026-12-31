Implemente um genérico `TupleToUnion<T>` que converte os valores de uma tupla em uma união desses valores.

Por exemplo

```ts
type Arr = ['1', '2', '3']

type Test = TupleToUnion<Arr> // expected to be '1' | '2' | '3'
```

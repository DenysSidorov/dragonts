Implementa un tipo `FilterOut<T, F>` que elimine de la tupla `T` los elementos del tipo `F`.

Por ejemplo,

```ts
type Filtered = FilterOut<[1, 2, null, 3], null> // [1, 2, 3]
```

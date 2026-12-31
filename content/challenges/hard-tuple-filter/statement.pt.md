Implemente um tipo `FilterOut<T, F>` que remove da tupla `T` os itens do tipo `F`.

Por exemplo,

```ts
type Filtered = FilterOut<[1, 2, null, 3], null> // [1, 2, 3]
```

Implémentez un type `FilterOut<T, F>` qui retire du tuple `T` les éléments du type `F`.

Par exemple,

```ts
type Filtered = FilterOut<[1, 2, null, 3], null> // [1, 2, 3]
```

Реализуйте тип `FilterOut<T, F>`, который убирает из кортежа `T` элементы типа `F`.

Например,

```ts
type Filtered = FilterOut<[1, 2, null, 3], null> // [1, 2, 3]
```

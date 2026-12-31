Реалізуйте тип `FilterOut<T, F>`, який прибирає з кортежу `T` елементи типу `F`.

Наприклад,

```ts
type Filtered = FilterOut<[1, 2, null, 3], null> // [1, 2, 3]
```

نفّذ النوع `FilterOut<T, F>` الذي يستبعد عناصر النوع المعطى `F` من الـ tuple المسمى `T`.

على سبيل المثال،

```ts
type Filtered = FilterOut<[1, 2, null, 3], null> // [1, 2, 3]
```

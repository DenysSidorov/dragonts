Реализуйте функцию JavaScript `Array.slice` в системе типов. `Slice<Arr, Start, End>` принимает три аргумента. Результатом должен быть подмассив `Arr` от индекса `Start` до `End`. Отрицательные индексы отсчитываются с конца.

Например

```ts
type Arr = [1, 2, 3, 4, 5]
type Result = Slice<Arr, 2, 4> // expected to be [3, 4]
```

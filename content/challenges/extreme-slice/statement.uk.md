Реалізуйте функцію JavaScript `Array.slice` у системі типів. `Slice<Arr, Start, End>` приймає три аргументи. Результатом має бути підмасив `Arr` від індексу `Start` до `End`. Від’ємні індекси рахуються з кінця.

Наприклад

```ts
type Arr = [1, 2, 3, 4, 5]
type Result = Slice<Arr, 2, 4> // expected to be [3, 4]
```

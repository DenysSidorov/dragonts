في هذا التحدي عليك تنفيذ النوع `Zip<T, U>`، ويجب أن يكون T و U من نوع `Tuple`

```ts
type exp = Zip<[1, 2], [true, false]> // expected to be [[1, true], [2, false]]
```

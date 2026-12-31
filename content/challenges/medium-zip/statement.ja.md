この課題では、型 `Zip<T, U>` を実装してください。T と U は `Tuple` でなければなりません

```ts
type exp = Zip<[1, 2], [true, false]> // expected to be [[1, true], [2, false]]
```

이 문제에서는 타입 `Zip<T, U>`를 구현해야 합니다. T와 U는 `Tuple`이어야 합니다

```ts
type exp = Zip<[1, 2], [true, false]> // expected to be [[1, true], [2, false]]
```

在本挑战中，你需要实现类型 `Zip<T, U>`，T 和 U 必须是 `Tuple`

```ts
type exp = Zip<[1, 2], [true, false]> // expected to be [[1, true], [2, false]]
```

튜플 `T`에서 주어진 타입 `F`의 항목을 걸러 내는 타입 `FilterOut<T, F>`를 구현하세요.

예를 들어,

```ts
type Filtered = FilterOut<[1, 2, null, 3], null> // [1, 2, 3]
```

이 문제에서는 `T > U`에 해당하는 타입 `GreaterThan<T, U>`를 구현해야 합니다

음수는 고려하지 않아도 됩니다.

예시

```ts
GreaterThan<2, 1> //should be true
GreaterThan<1, 1> //should be false
GreaterThan<10, 100> //should be false
GreaterThan<111, 11> //should be true
```

행운을 빕니다!

`lodash`를 아시나요? `Chunk`는 그중 매우 유용한 함수입니다. 이제 직접 구현해 봅시다. `Chunk<T, N>`은 필수 타입 매개변수 두 개를 받습니다. `T`는 `튜플`이어야 하고 `N`은 `1 이상의 정수`여야 합니다

```ts
type exp1 = Chunk<[1, 2, 3], 2> // expected to be [[1, 2], [3]]
type exp2 = Chunk<[1, 2, 3], 4> // expected to be [[1, 2, 3]]
type exp3 = Chunk<[1, 2, 3], 1> // expected to be [[1], [2], [3]]
```

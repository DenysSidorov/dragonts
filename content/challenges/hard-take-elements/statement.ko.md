배열 `Arr`의 처음 `N`개 요소를 반환하는 타입 `Take<N, Arr>`을 구현하세요. `N`이 음수이면 마지막 `|N|`개 요소를 반환하세요

예를 들어,

```ts
type T0 = Take<2, [1, 2, 3]> // [1, 2]
type T1 = Take<3, ['1', 2, true, false]> // ['1', 2, true]
type T2 = Take<-2, [1, 2, 3]> // [2, 3]
type T3 = Take<0, [1, 2, 3]> // []
type T4 = Take<5, [1, 2, 3]> // [1, 2, 3]
type T5 = Take<3, []> // []
```

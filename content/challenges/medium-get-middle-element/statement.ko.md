`GetMiddleElement` 메서드를 구현해 배열의 가운데 요소를 구하세요. 결과는 배열로 나타냅니다

> 배열의 길이가 홀수이면 가운데 요소를 반환하세요
> 배열의 길이가 짝수이면 가운데 두 요소를 반환하세요

예시

```ts
  type simple1 = GetMiddleElement<[1, 2, 3, 4, 5]>, // expected to be [3]
  type simple2 = GetMiddleElement<[1, 2, 3, 4, 5, 6]> // expected to be [3, 4]
```

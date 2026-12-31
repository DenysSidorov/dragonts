행렬의 전치는 행렬을 대각선을 기준으로 뒤집는 연산입니다. 즉 행렬 A의 행과 열 인덱스를 맞바꾸어 다른 행렬을 만들며, 흔히 A<sup>T</sup>로 표기합니다.

```ts
type Matrix = Transpose <[[1]]>; // expected to be [[1]]
type Matrix1 = Transpose <[[1, 2], [3, 4]]>; // expected to be [[1, 3], [2, 4]]
type Matrix2 = Transpose <[[1, 2, 3], [4, 5, 6]]>; // expected to be [[1, 4], [2, 5], [3, 6]]
```

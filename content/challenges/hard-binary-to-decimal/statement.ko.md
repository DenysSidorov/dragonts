0과 1로 이루어진 정확한 문자열 타입 `S`를 받아, `S`를 이진수로 보았을 때 해당하는 정확한 숫자 타입을 반환하는 `BinaryToDecimal<S>`를 구현하세요. `S`의 길이는 8 이하이고 비어 있지 않다고 가정해도 됩니다.

```ts
type Res1 = BinaryToDecimal<'10'>; // expected to be 2
type Res2 = BinaryToDecimal<'0011'>; // expected to be 3
```

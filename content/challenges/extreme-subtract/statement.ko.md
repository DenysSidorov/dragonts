BuildTuple을 사용해 JavaScript의 ` - `에 해당하는 뺄셈 타입 Subtraction을 구현하세요.

빼어지는 수가 빼는 수보다 작으면 결과는 `never`여야 합니다.

간단한 버전입니다.

예시

```ts
Subtract<2, 1> // expect to be 1
Subtract<1, 2> // expect to be never
```

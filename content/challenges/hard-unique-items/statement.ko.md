TypeScript의 어떤 개념은 타입으로 기술할 수 없지만 타입 제약으로는 표현할 수 있습니다. 예를 들어 양수 타입은 정의할 수 없지만, 숫자 리터럴 타입이 양수인지는 확인할 수 있습니다. 이런 제약을 적용하는 패턴 중 하나가 제약된 항등 함수(constrained identity function, CIF)입니다. CIF는 매개변수 하나를 받아 타입을 추론하고, 추가 검사를 수행한 뒤, 매개변수를 그대로 반환합니다.

```ts
// Ensures `n` is a positive number
function positive<const N extends number>(n: `${N}` extends `-${string}` ? never : N) {
  return n
}

const a = positive(1) // Ok
const b = positive(-1) // Error, -1 is not assignable to never
```

리터럴 튜플을 받아 모든 요소가 고유함을 보장하는 CIF `uniqueItems`를 작성하세요. 변경 가능한 튜플과 readonly 튜플 중 무엇을 써도 좋습니다.

보너스 과제: `not assignable to never` 대신 도움이 되는 오류 메시지를 보여 주세요. 보너스 과제: 인수 전체가 아니라 반복되는 튜플 요소만 오류로 처리하세요.

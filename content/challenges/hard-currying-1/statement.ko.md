> 이 문제에는 TypeScript 4.0을 권장합니다

[커링](https://en.wikipedia.org/wiki/Currying)은 여러 인수를 받는 함수를 인수를 하나씩 받는 함수들의 연속으로 바꾸는 기법입니다.

예시:

```ts
const add = (a: number, b: number) => a + b
const three = add(1, 2)

const curriedAdd = Currying(add)
const five = curriedAdd(2)(3)
```

`Currying`에 전달되는 함수에는 인수가 여러 개 있을 수 있으며, 올바르게 타입을 지정해야 합니다.

이 문제에서 커링된 함수는 한 번에 인수를 하나만 받습니다. 모든 인수가 채워지면 결과를 반환해야 합니다.

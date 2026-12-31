[커링](https://en.wikipedia.org/wiki/Currying)은 여러 인수를 받는 함수를 인수를 하나씩 받는 함수들의 연속으로 바꾸는 기법입니다.

하지만 실무에서는 동적 인수를 커링하는 일도 흔합니다. 예를 들어 `Function.bind(this, [...params])` API가 있습니다.

```ts
const func = (a: number, b: number, c: number) => {
  return a + b + c
}

const bindFunc = func(null, 1, 2)

const result = bindFunc(3) // result: 6
```

따라서 `Currying 1`을 바탕으로 동적 인수 버전이 필요합니다:

```ts
const add = (a: number, b: number, c: number) => a + b + c
const three = add(1, 1, 1) 

const curriedAdd = DynamicParamsCurrying(add)
const six = curriedAdd(1, 2, 3)
const seven = curriedAdd(1, 2)(4)
const nine = curriedAdd(2)(3)(4)
```

이 문제에서 `DynamicParamsCurrying`은 인수가 0개 이상인 함수를 받을 수 있으며, 올바르게 타입을 지정해야 합니다. 반환된 함수는 하나 이상의 인수를 받을 수 있습니다. 모든 인수가 채워지면 원래 함수의 반환 타입을 올바르게 내놓아야 합니다.

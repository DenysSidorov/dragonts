[lodash의 `get` 함수](https://lodash.com/docs/4.17.15#get)는 JavaScript에서 중첩된 값에 접근할 때 아주 편리한 도우미입니다. 하지만 TypeScript에서는 이런 함수를 쓰면 타입 정보를 잃게 됩니다. TS 4.1에 도입될 [Template Literal Types](https://devblogs.microsoft.com/typescript/announcing-typescript-4-1-beta/#template-literal-types) 기능을 사용하면 `get`에 올바르게 타입을 지정할 수 있습니다. 구현할 수 있나요?

예를 들어,

```ts
type Data = {
  foo: {
    bar: {
      value: 'foobar',
      count: 6,
    },
    included: true,
  },
  hello: 'world'
}
  
type A = Get<Data, 'hello'> // 'world'
type B = Get<Data, 'foo.bar.count'> // 6
type C = Get<Data, 'foo.bar'> // { value: 'foobar', count: 6 }
```

이 문제에서는 배열 접근을 지원하지 않아도 됩니다.

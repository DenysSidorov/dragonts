prop 값을 인터페이스로 꺼내는 타입을 구현하세요. 이 타입은 두 인수를 받습니다. 결과는 prop의 값들을 가진 객체여야 합니다. prop의 값은 객체입니다.

  예시

```ts
type Test = { id: '1', myProp: { foo: '2' }}
type Result = ExtractToObject<Test, 'myProp'> // expected to be { id: '1', foo: '2' }
```

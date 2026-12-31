유틸리티 타입 [Omit](https://www.typescriptlang.org/docs/handbook/utility-types.html#omittype-keys)과 비슷한 타입 `DeepOmit`을 구현하세요. 이 타입은 두 인수를 받습니다.

예시:

```ts
type obj = {
  person: {
    name: string;
    age: {
      value: number
    }
  }
}

type test1 = DeepOmit<obj, 'person'>    // {}
type test2 = DeepOmit<obj, 'person.name'> // { person: { age: { value: number } } }
type test3 = DeepOmit<obj, 'name'> // { person: { name: string; age: { value: number } } }
type test4 = DeepOmit<obj, 'person.age.value'> // { person: { name: string; age: {} } }
```

두 타입 인수 `T`와 `K`를 받는 제네릭 `RequiredByKeys<T,  K>`를 구현하세요.

`K`는 `T`의 속성 중 필수로 만들 속성의 집합을 지정합니다. `K`가 주어지지 않으면 일반 `Required<T>`처럼 모든 속성을 필수로 만들어야 합니다.

예시

```typescript
interface User {
  name?: string
  age?: number
  address?: string
}

type UserRequiredName = RequiredByKeys<User, 'name'> // { name: string; age?: number; address?: string }

```

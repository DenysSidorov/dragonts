가변 개수의 타입을 하나의 새 타입으로 병합하세요. 키가 겹치면 그 값들은 유니언으로 합쳐야 합니다.

예시:

```ts
type Foo = { a: 1; b: 2 }
type Bar = { a: 2 }
type Baz = { c: 3 }

type Result = MergeAll<[Foo, Bar, Baz]> // expected to be { a: 1 | 2; b: 2; c: 3 }
```

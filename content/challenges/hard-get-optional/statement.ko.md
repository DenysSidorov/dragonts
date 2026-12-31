모든 선택적 필드만 남기는 고급 유틸리티 타입 `GetOptional<T>`를 구현하세요

예시

```ts
type I = GetOptional<{ foo: number, bar?: string }> // expected to be { bar?: string }
```

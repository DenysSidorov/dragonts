모든 필수 필드만 남기는 고급 유틸리티 타입 `GetRequired<T>`를 구현하세요

예시

```ts
type I = GetRequired<{ foo: number, bar?: string }> // expected to be { foo: number }
```

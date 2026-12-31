정확한 문자열 타입 두 개를 받아 `T`가 `U`로 시작하는지 반환하는 `StartsWith<T, U>`를 구현하세요

예시

```typescript
type a = StartsWith<'abc', 'ac'> // expected to be false
type b = StartsWith<'abc', 'ab'> // expected to be true
type c = StartsWith<'abc', 'abcd'> // expected to be false
```

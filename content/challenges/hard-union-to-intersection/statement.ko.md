고급 유틸리티 타입 `UnionToIntersection<U>`를 구현하세요

예시

```ts
type I = UnionToIntersection<'foo' | 42 | true> // expected to be 'foo' & 42 & true
```

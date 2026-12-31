변경 가능한(readonly가 아닌) 모든 키를 유니언으로 모으는 고급 유틸리티 타입 MutableKeys<T>를 구현하세요.

예시:

```ts
type Keys = MutableKeys<{ readonly foo: string; bar: number }>;
// expected to be “bar”
```

`Array.lastIndexOf`의 타입 버전을 구현하세요. `LastIndexOf<T, U>`는 배열 `T`와 임의의 `U`를 받아 배열 `T`에서 마지막 `U`의 인덱스를 반환합니다

예시:

```typescript
type Res1 = LastIndexOf<[1, 2, 3, 2, 1], 2> // 3
type Res2 = LastIndexOf<[0, 0, 0], 2> // -1
```

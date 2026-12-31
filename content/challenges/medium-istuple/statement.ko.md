입력 타입 ```T```를 받아 ```T```가 튜플 타입인지 반환하는 타입 ```IsTuple```을 구현하세요.

예시:

```typescript
type case1 = IsTuple<[number]> // true
type case2 = IsTuple<readonly [number]> // true
type case3 = IsTuple<number[]> // false
```

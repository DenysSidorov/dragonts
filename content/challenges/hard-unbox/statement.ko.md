배열, 함수, 프로미스, 튜플을 “언박싱”하는 타입은 어떻게 만들 수 있을까요?

예시:

```typescript
Unbox<string> // string
Unbox<()=>number> // number
Unbox<boolean[]> // boolean
Unbox<Promise<boolean>> // boolean
```

보너스: 재귀적으로 만들 수 있나요?

```typescript
Unbox<() => () => () => () => number> // number
```

더블 보너스: 재귀를 제어할 수 있나요?

```typescript
Unbox<() => () => () => () => number, 3> // () => number
```

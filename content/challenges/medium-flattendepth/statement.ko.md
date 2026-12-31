배열을 지정한 깊이까지 재귀적으로 평탄화하세요.

예시:

```typescript
type a = FlattenDepth<[1, 2, [3, 4], [[[5]]]], 2> // [1, 2, 3, 4, [5]]. flattern 2 times
type b = FlattenDepth<[1, 2, [3, 4], [[[5]]]]> // [1, 2, 3, 4, [[5]]]. Depth defaults to be 1
```

깊이가 주어지면 양의 정수임이 보장됩니다.

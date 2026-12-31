入力の型 ```T``` を受け取り、```T``` がタプル型かどうかを返す型 ```IsTuple``` を実装してください。

例:

```typescript
type case1 = IsTuple<[number]> // true
type case2 = IsTuple<readonly [number]> // true
type case3 = IsTuple<number[]> // false
```

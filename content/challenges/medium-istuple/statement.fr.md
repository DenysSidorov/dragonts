Implémentez un type ```IsTuple``` qui prend un type ```T``` et indique si ```T``` est un type tuple.

Par exemple :

```typescript
type case1 = IsTuple<[number]> // true
type case2 = IsTuple<readonly [number]> // true
type case3 = IsTuple<number[]> // false
```

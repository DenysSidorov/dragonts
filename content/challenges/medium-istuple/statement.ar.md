نفّذ النوع `IsTuple` الذي يأخذ نوعًا مدخلًا `T` ويخبر هل `T` من نوع tuple.

على سبيل المثال:

```typescript
type case1 = IsTuple<[number]> // true
type case2 = IsTuple<readonly [number]> // true
type case3 = IsTuple<number[]> // false
```

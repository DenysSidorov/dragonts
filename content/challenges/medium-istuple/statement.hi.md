टाइप `IsTuple` बनाएँ, जो इनपुट टाइप `T` ले और बताए कि `T` टपल टाइप है या नहीं।

उदाहरण के लिए:

```typescript
type case1 = IsTuple<[number]> // true
type case2 = IsTuple<readonly [number]> // true
type case3 = IsTuple<number[]> // false
```

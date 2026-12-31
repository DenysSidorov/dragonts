টাইপ `IsTuple` তৈরি করুন, যা ইনপুট টাইপ `T` নেয় এবং জানায় `T` টাপল টাইপ কি না।

উদাহরণস্বরূপ:

```typescript
type case1 = IsTuple<[number]> // true
type case2 = IsTuple<readonly [number]> // true
type case3 = IsTuple<number[]> // false
```

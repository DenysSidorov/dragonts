टाइप `IsUnion` बनाएँ, जो इनपुट टाइप `T` ले और बताए कि `T` यूनियन टाइप में हल होता है या नहीं।

उदाहरण के लिए:

```ts
type case1 = IsUnion<string> // false
type case2 = IsUnion<string | number> // true
type case3 = IsUnion<[string | number]> // false
```

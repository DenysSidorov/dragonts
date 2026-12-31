`StartsWith<T, U>` बनाएँ, जो दो सटीक स्ट्रिंग टाइप ले और बताए कि `T`, `U` से शुरू होता है या नहीं

उदाहरण के लिए

```typescript
type a = StartsWith<'abc', 'ac'> // expected to be false
type b = StartsWith<'abc', 'ab'> // expected to be true
type c = StartsWith<'abc', 'abcd'> // expected to be false
```

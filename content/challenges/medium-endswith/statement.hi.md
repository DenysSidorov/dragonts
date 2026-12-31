`EndsWith<T, U>` बनाएँ, जो दो सटीक स्ट्रिंग टाइप ले और बताए कि `T`, `U` पर ख़त्म होता है या नहीं

उदाहरण के लिए:

```typescript
type a = EndsWith<'abc', 'bc'> // expected to be true
type b = EndsWith<'abc', 'abc'> // expected to be true
type c = EndsWith<'abc', 'd'> // expected to be false
```

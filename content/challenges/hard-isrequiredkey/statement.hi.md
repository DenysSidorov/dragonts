एक जेनेरिक `IsRequiredKey<T, K>` बनाएँ, जो बताए कि `K`, `T` की अनिवार्य कुंजी है या नहीं।

उदाहरण के लिए

```typescript
type A = IsRequiredKey<{ a: number, b?: string },'a'> // true
type B = IsRequiredKey<{ a: number, b?: string },'b'> // false
type C = IsRequiredKey<{ a: number, b?: string },'b' | 'a'> // false
```

`StartsWith<T, U>` بنائیں جو دو مخصوص سٹرنگ ٹائپ لے اور بتائے کہ کیا `T`، `U` سے شروع ہوتا ہے

مثال کے طور پر

```typescript
type a = StartsWith<'abc', 'ac'> // expected to be false
type b = StartsWith<'abc', 'ab'> // expected to be true
type c = StartsWith<'abc', 'abcd'> // expected to be false
```

`EndsWith<T, U>` بنائیں جو دو مخصوص سٹرنگ ٹائپ لے اور بتائے کہ کیا `T`، `U` پر ختم ہوتا ہے

مثال کے طور پر:

```typescript
type a = EndsWith<'abc', 'bc'> // expected to be true
type b = EndsWith<'abc', 'abc'> // expected to be true
type c = EndsWith<'abc', 'd'> // expected to be false
```

ٹائپ `IsTuple` بنائیں جو ان پٹ ٹائپ `T` لے اور بتائے کہ `T` ٹپل ٹائپ ہے یا نہیں۔

مثال کے طور پر:

```typescript
type case1 = IsTuple<[number]> // true
type case2 = IsTuple<readonly [number]> // true
type case3 = IsTuple<number[]> // false
```

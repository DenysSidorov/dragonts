ٹائپ `IsUnion` بنائیں جو ان پٹ ٹائپ `T` لے اور بتائے کہ `T` یونین ٹائپ پر پہنچتا ہے یا نہیں۔

مثال کے طور پر:

```ts
type case1 = IsUnion<string> // false
type case2 = IsUnion<string | number> // true
type case3 = IsUnion<[string | number]> // false
```

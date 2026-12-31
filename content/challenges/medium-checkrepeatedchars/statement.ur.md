ٹائپ `CheckRepeatedChars<S>` بنائیں جو بتائے کہ ٹائپ `S` میں دہرائے گئے حروف ہیں یا نہیں۔

مثال کے طور پر:

```ts
type CheckRepeatedChars<'abc'>   // false
type CheckRepeatedChars<'aba'>   // true
```

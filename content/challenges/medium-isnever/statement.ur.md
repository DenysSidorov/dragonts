ٹائپ IsNever بنائیں جو ان پٹ ٹائپ `T` لے۔ اگر ٹائپ `never` پر پہنچے تو `true` لوٹائیں، ورنہ `false`۔

مثال کے طور پر:

```ts
type A = IsNever<never> // expected to be true
type B = IsNever<undefined> // expected to be false
type C = IsNever<null> // expected to be false
type D = IsNever<[]> // expected to be false
type E = IsNever<number> // expected to be false
```

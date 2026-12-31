یوٹیلیٹی ٹائپ `If<C, T, F>` بنائیں جو شرط `C`، درست ہونے پر قدر `T` اور غلط ہونے پر قدر `F` لے۔ `C` یا تو `true` ہو گا یا `false`، جبکہ `T` اور `F` کوئی بھی ٹائپ ہو سکتے ہیں۔

مثال کے طور پر:

```ts
type A = If<true, 'a', 'b'>  // expected to be 'a'
type B = If<false, 'a', 'b'> // expected to be 'b'
```

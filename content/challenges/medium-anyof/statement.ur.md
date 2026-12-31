ٹائپ سسٹم میں Python جیسا `any` فنکشن بنائیں۔ ٹائپ ایک ایرے لیتا ہے اور ایرے کا کوئی عنصر درست ہو تو `true` لوٹاتا ہے۔ ایرے خالی ہو تو `false` لوٹائیں۔

مثال کے طور پر:

```ts
type Sample1 = AnyOf<[1, "", false, [], {}]> // expected to be true.
type Sample2 = AnyOf<[0, "", false, [], {}]> // expected to be false.
```

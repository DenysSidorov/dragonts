Array.indexOf کا ٹائپ ورژن بنائیں۔ indexOf<T, U> ایرے T اور کوئی بھی U لیتا ہے اور ایرے T میں پہلے U کا انڈیکس لوٹاتا ہے۔

```ts
type Res = IndexOf<[1, 2, 3], 2>; // expected to be 1
type Res1 = IndexOf<[2,6, 3,8,4,1,7, 3,9], 3>; // expected to be 2
type Res2 = IndexOf<[0, 0, 0], 2>; // expected to be -1
```

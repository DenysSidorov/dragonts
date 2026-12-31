اس چیلنج میں آپ کو ٹائپ `Zip<T, U>` بنانا ہے، T اور U کو `Tuple` ہونا چاہیے

```ts
type exp = Zip<[1, 2], [true, false]> // expected to be [[1, true], [2, false]]
```

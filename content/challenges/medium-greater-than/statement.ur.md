اس چیلنج میں آپ کو `T > U` جیسا ٹائپ `GreaterThan<T, U>` بنانا ہے

منفی اعداد پر غور کرنے کی ضرورت نہیں۔

مثال کے طور پر

```ts
GreaterThan<2, 1> //should be true
GreaterThan<1, 1> //should be false
GreaterThan<10, 100> //should be false
GreaterThan<111, 11> //should be true
```

نیک تمنائیں!

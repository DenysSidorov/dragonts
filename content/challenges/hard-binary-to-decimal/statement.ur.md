`BinaryToDecimal<S>` بنائیں جو 0 اور 1 پر مشتمل مخصوص سٹرنگ ٹائپ `S` لے اور وہ مخصوص نمبر ٹائپ لوٹائے جو `S` کو بائنری ماننے پر `S` کے مطابق ہو۔ آپ مان سکتے ہیں کہ `S` کی لمبائی 8 یا اس سے کم ہے اور `S` خالی نہیں۔

```ts
type Res1 = BinaryToDecimal<'10'>; // expected to be 2
type Res2 = BinaryToDecimal<'0011'>; // expected to be 3
```

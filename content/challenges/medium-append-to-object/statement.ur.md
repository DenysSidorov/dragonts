ایک ٹائپ بنائیں جو انٹرفیس میں نیا فیلڈ شامل کرے۔ ٹائپ تین آرگیومنٹ لیتا ہے۔ نتیجہ نئے فیلڈ والا آبجیکٹ ہونا چاہیے۔

مثال کے طور پر

```ts
type Test = { id: '1' }
type Result = AppendToObject<Test, 'value', 4> // expected to be { id: '1', value: 4 }
```

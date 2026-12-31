String to Union ٹائپ بنائیں۔ ٹائپ سٹرنگ آرگیومنٹ لیتا ہے۔ نتیجہ ان پٹ کے حروف کی یونین ہونا چاہیے

مثال کے طور پر

```ts
type Test = "123"
type Result = StringToUnion<Test> // expected to be "1" | "2" | "3"
```

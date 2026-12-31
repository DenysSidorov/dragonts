ٹائپ `Absolute` بنائیں جو string، number یا bigint لے۔ نتیجہ مثبت عدد کی سٹرنگ ہونا چاہیے

مثال کے طور پر

```ts
type Test = -100
type Result = Absolute<Test> // expected to be "100"
```

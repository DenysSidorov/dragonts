BuildTuple استعمال کر کے Subtraction ٹائپ بنائیں، یعنی JavaScript کا ` - `۔

اگر پہلا عدد گھٹائے جانے والے عدد سے چھوٹا ہو تو نتیجہ `never` ہونا چاہیے۔

یہ ایک سادہ ورژن ہے۔

مثال کے طور پر

```ts
Subtract<2, 1> // expect to be 1
Subtract<1, 2> // expect to be never
```

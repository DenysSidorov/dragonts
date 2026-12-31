`TrimRight<T>` بنائیں جو ایک مخصوص سٹرنگ ٹائپ لے اور آخر کی خالی جگہ ہٹا کر نئی سٹرنگ لوٹائے۔

مثال کے طور پر:

```ts
type Trimmed = TrimRight<'   Hello World    '> // expected to be '   Hello World'
```

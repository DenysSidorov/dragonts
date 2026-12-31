میٹرکس کا ٹرانسپوز ایسا عمل ہے جو میٹرکس کو اس کے وتر پر پلٹ دیتا ہے؛ یعنی میٹرکس A کے قطار اور کالم کے انڈیکس بدل کر ایک اور میٹرکس بناتا ہے، جسے اکثر A<sup>T</sup> لکھا جاتا ہے۔

```ts
type Matrix = Transpose <[[1]]>; // expected to be [[1]]
type Matrix1 = Transpose <[[1, 2], [3, 4]]>; // expected to be [[1, 3], [2, 4]]
type Matrix2 = Transpose <[[1, 2, 3], [4, 5, 6]]>; // expected to be [[1, 4], [2, 5], [3, 6]]
```

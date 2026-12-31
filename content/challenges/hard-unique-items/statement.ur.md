TypeScript کے کچھ تصورات ٹائپ سے بیان نہیں ہو سکتے، لیکن ٹائپ کی پابندیوں (constraints) سے ظاہر کیے جا سکتے ہیں۔ مثلاً آپ مثبت اعداد کا ٹائپ ڈیفائن نہیں کر سکتے، لیکن جانچ سکتے ہیں کہ عددی لٹرل ٹائپ مثبت ہے یا نہیں۔ ایسی پابندیاں بنانے کا ایک طریقہ constrained identity function (CIF) ہے۔ CIF ایک پیرامیٹر لیتا ہے، اس کا ٹائپ infer کرتا ہے، اضافی جانچ کرتا ہے اور پیرامیٹر کو بغیر بدلے لوٹا دیتا ہے۔

```ts
// Ensures `n` is a positive number
function positive<const N extends number>(n: `${N}` extends `-${string}` ? never : N) {
  return n
}

const a = positive(1) // Ok
const b = positive(-1) // Error, -1 is not assignable to never
```

ایک CIF `uniqueItems` لکھیں جو لٹرل کا ٹپل لے اور یقینی بنائے کہ وہ سب منفرد ہیں۔ آپ قابلِ تبدیلی یا readonly، کوئی بھی ٹپل استعمال کر سکتے ہیں۔

بونس کام: `not assignable to never` کے بجائے مددگار خرابی کے پیغامات۔ بونس کام: پورے آرگیومنٹ کے بجائے صرف دہرائے گئے ٹپل عناصر کو خرابی سمجھنا۔

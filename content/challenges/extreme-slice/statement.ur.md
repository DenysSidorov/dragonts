JavaScript کا `Array.slice` فنکشن ٹائپ سسٹم میں بنائیں۔ `Slice<Arr, Start, End>` تین آرگیومنٹ لیتا ہے۔ نتیجہ `Arr` کا وہ حصہ ہونا چاہیے جو انڈیکس `Start` سے `End` تک ہے۔ منفی نمبر والے انڈیکس آخر سے گنے جائیں گے۔

مثال کے طور پر

```ts
type Arr = [1, 2, 3, 4, 5]
type Result = Slice<Arr, 2, 4> // expected to be [3, 4]
```

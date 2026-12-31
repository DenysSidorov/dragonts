ٹائپ `UnionToTuple` بنائیں جو یونین کو ٹپل میں بدلے۔

ہم جانتے ہیں کہ یونین میں ترتیب نہیں ہوتی، لیکن ٹپل میں ہوتی ہے۔ اس کا مطلب ہے کہ یونین بناتے یا بدلتے وقت اس کے ارکان کے درمیان کسی ترتیب کے برقرار رہنے کو فرض نہیں کرنا چاہیے۔

اس لیے اس چیلنج میں **نتیجے کے ٹپل میں عناصر کی کوئی بھی ترتیب قابلِ قبول ہے**۔

آپ کا ٹائپ ان دو ٹائپ میں سے کسی ایک پر پہنچنا چاہیے، لیکن ان کی یونین پر ***نہیں***!

```ts
UnionToTuple<1>           // [1], and correct
UnionToTuple<'any' | 'a'> // ['any','a'], and correct
```

یا

```ts
UnionToTuple<'any' | 'a'> // ['a','any'], and correct
```

اور یہ تمام قابلِ قبول ٹپل کی یونین نہیں ہونا چاہیے...

```ts
UnionToTuple<'any' | 'a'> // ['a','any'] | ['any','a'], which is incorrect
```

یونین سکڑ بھی سکتی ہے، یعنی کچھ ٹائپ دوسروں کو جذب کر سکتے ہیں (یا ان میں جذب ہو سکتے ہیں)، اور اسے روکنے کا کوئی طریقہ نہیں۔ یہ مثالیں دیکھیں:

```ts
Equal<UnionToTuple<any | 'a'>,       UnionToTuple<any>>         // will always be a true
Equal<UnionToTuple<unknown | 'a'>,   UnionToTuple<unknown>>     // will always be a true
Equal<UnionToTuple<never | 'a'>,     UnionToTuple<'a'>>         // will always be a true
Equal<UnionToTuple<'a' | 'a' | 'a'>, UnionToTuple<'a'>>         // will always be a true
```

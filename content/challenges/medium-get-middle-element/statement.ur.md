`GetMiddleElement` میتھڈ بنا کر ایرے کا درمیانی عنصر حاصل کریں، جو ایرے کی شکل میں ہو

> اگر ایرے کی لمبائی طاق ہو تو درمیانی عنصر لوٹائیں
> اگر ایرے کی لمبائی جفت ہو تو دو درمیانی عناصر لوٹائیں

مثال کے طور پر

```ts
  type simple1 = GetMiddleElement<[1, 2, 3, 4, 5]>, // expected to be [3]
  type simple2 = GetMiddleElement<[1, 2, 3, 4, 5, 6]> // expected to be [3, 4]
```

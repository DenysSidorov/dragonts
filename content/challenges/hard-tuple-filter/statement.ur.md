ٹائپ `FilterOut<T, F>` بنائیں جو ٹپل `T` سے دیے گئے ٹائپ `F` کے آئٹم نکال دے۔

مثال کے طور پر،

```ts
type Filtered = FilterOut<[1, 2, null, 3], null> // [1, 2, 3]
```

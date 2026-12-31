کیا آپ `lodash` کو جانتے ہیں؟ `Chunk` اس کا ایک بہت مفید فنکشن ہے، چلیں اسے بناتے ہیں۔ `Chunk<T, N>` دو لازمی ٹائپ پیرامیٹر لیتا ہے: `T` کو `ٹپل` اور `N` کو `مکمل عدد >=1` ہونا چاہیے

```ts
type exp1 = Chunk<[1, 2, 3], 2> // expected to be [[1, 2], [3]]
type exp2 = Chunk<[1, 2, 3], 4> // expected to be [[1, 2, 3]]
type exp3 = Chunk<[1, 2, 3], 1> // expected to be [[1], [2], [3]]
```

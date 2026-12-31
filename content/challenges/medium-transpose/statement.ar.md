منقول المصفوفة عملية تقلب المصفوفة حول قطرها؛ أي أنها تبدّل فهارس صفوف وأعمدة المصفوفة A بإنتاج مصفوفة أخرى، يُرمز إليها غالبًا بـ A<sup>T</sup>.

```ts
type Matrix = Transpose <[[1]]>; // expected to be [[1]]
type Matrix1 = Transpose <[[1, 2], [3, 4]]>; // expected to be [[1, 3], [2, 4]]
type Matrix2 = Transpose <[[1, 2, 3], [4, 5, 6]]>; // expected to be [[1, 4], [2, 5], [3, 6]]
```

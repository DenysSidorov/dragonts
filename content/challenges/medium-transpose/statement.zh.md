矩阵的转置是将矩阵沿对角线翻转的运算；也就是说，它交换矩阵 A 的行索引和列索引，得到另一个矩阵，通常记作 A<sup>T</sup>。

```ts
type Matrix = Transpose <[[1]]>; // expected to be [[1]]
type Matrix1 = Transpose <[[1, 2], [3, 4]]>; // expected to be [[1, 3], [2, 4]]
type Matrix2 = Transpose <[[1, 2, 3], [4, 5, 6]]>; // expected to be [[1, 4], [2, 5], [3, 6]]
```

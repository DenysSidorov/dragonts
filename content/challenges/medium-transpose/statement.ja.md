行列の転置とは、行列を対角線に沿って反転させる操作です。つまり、行列 A の行と列のインデックスを入れ替えて別の行列を作ります。この行列はよく A<sup>T</sup> と表記されます。

```ts
type Matrix = Transpose <[[1]]>; // expected to be [[1]]
type Matrix1 = Transpose <[[1, 2], [3, 4]]>; // expected to be [[1, 3], [2, 4]]
type Matrix2 = Transpose <[[1, 2, 3], [4, 5, 6]]>; // expected to be [[1, 4], [2, 5], [3, 6]]
```

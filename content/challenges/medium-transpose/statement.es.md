La transpuesta de una matriz es un operador que la refleja respecto a su diagonal; es decir, intercambia los índices de fila y columna de la matriz A y produce otra matriz, que suele denotarse como A<sup>T</sup>.

```ts
type Matrix = Transpose <[[1]]>; // expected to be [[1]]
type Matrix1 = Transpose <[[1, 2], [3, 4]]>; // expected to be [[1, 3], [2, 4]]
type Matrix2 = Transpose <[[1, 2, 3], [4, 5, 6]]>; // expected to be [[1, 4], [2, 5], [3, 6]]
```

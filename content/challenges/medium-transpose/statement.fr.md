La transposée d’une matrice s’obtient par un opérateur qui la retourne par rapport à sa diagonale : il échange les indices de ligne et de colonne de la matrice A et produit une autre matrice, souvent notée A<sup>T</sup>.

```ts
type Matrix = Transpose <[[1]]>; // expected to be [[1]]
type Matrix1 = Transpose <[[1, 2], [3, 4]]>; // expected to be [[1, 3], [2, 4]]
type Matrix2 = Transpose <[[1, 2, 3], [4, 5, 6]]>; // expected to be [[1, 4], [2, 5], [3, 6]]
```

O Sudoku é um famoso jogo de papel e caneta. O objetivo é preencher uma grade de 9x9 com números para que cada linha, coluna e seção de 3x3 contenha todos os dígitos de 1 a 9. Você recebe uma grade de 9x9 completa e precisa determinar se ela é uma solução válida. Retorne true se for e false se não for.

```ts
type Matrix = [
  [9, 5, 7, 8, 4, 6, 1, 3, 2],
  [2, 3, 4, 5, 9, 1, 6, 7, 8],
  [1, 8, 6, 7, 3, 2, 5, 4, 9],
  [8, 9, 1, 6, 2, 3, 4, 5, 7],
  [3, 4, 5, 9, 7, 8, 2, 6, 1],
  [6, 7, 2, 1, 5, 4, 8, 9, 3],
  [4, 6, 8, 3, 1, 9, 7, 2, 5],
  [5, 2, 3, 4, 8, 7, 9, 1, 6],
  [7, 1, 9, 2, 6, 5, 3, 8, 4]
]
type result = ValidSudoku <Matrix>; // expected to be true
```

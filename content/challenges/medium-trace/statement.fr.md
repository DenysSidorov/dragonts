La trace d’une matrice carrée est la somme des éléments de sa diagonale principale. Il est toutefois difficile de calculer la somme avec le système de types. Pour simplifier, renvoyez les éléments de la diagonale principale sous forme d’union.

Par exemple :

```ts
type Arr = [
  [1,2],
  [3,4]
]
type Test = Trace<Arr> // expected to be 1 | 4
```

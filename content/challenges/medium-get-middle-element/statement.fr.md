Obtenez l’élément central du tableau en implémentant une méthode `GetMiddleElement` ; le résultat est représenté par un tableau

> Si la longueur du tableau est impaire, renvoyez l’élément central
> Si la longueur du tableau est paire, renvoyez les deux éléments centraux

Par exemple

```ts
  type simple1 = GetMiddleElement<[1, 2, 3, 4, 5]>, // expected to be [3]
  type simple2 = GetMiddleElement<[1, 2, 3, 4, 5, 6]> // expected to be [3, 4]
```

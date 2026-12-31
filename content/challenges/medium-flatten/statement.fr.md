Dans ce défi, vous devez écrire un type qui prend un tableau et produit le type du tableau aplati.

Par exemple :

```ts
type flatten = Flatten<[1, 2, [3, 4], [[[5]]]]> // [1, 2, 3, 4, 5]
```

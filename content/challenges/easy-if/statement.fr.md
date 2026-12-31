Implémentez le type utilitaire `If<C, T, F>`, qui accepte une condition `C`, une valeur `T` pour le cas vrai et une valeur `F` pour le cas faux. `C` doit être `true` ou `false`, tandis que `T` et `F` peuvent être de n’importe quel type.

Par exemple :

```ts
type A = If<true, 'a', 'b'>  // expected to be 'a'
type B = If<false, 'a', 'b'> // expected to be 'b'
```

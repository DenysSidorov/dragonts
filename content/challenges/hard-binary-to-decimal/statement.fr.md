Implémentez `BinaryToDecimal<S>`, qui prend un type chaîne exact `S` composé de 0 et de 1 et renvoie le type nombre exact correspondant à `S` lu comme un nombre binaire. Vous pouvez supposer que la longueur de `S` est inférieure ou égale à 8 et que `S` n’est pas vide.

```ts
type Res1 = BinaryToDecimal<'10'>; // expected to be 2
type Res2 = BinaryToDecimal<'0011'>; // expected to be 3
```

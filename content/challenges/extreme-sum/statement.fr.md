Implémentez un type `Sum<A, B>` qui additionne deux entiers non négatifs et renvoie la somme sous forme de chaîne. Les nombres peuvent être fournis en string, number ou bigint.

Par exemple,

```ts
type T0 = Sum<2, 3> // '5'
type T1 = Sum<'13', '21'> // '34'
type T2 = Sum<'328', 7> // '335'
type T3 = Sum<1_000_000_000_000n, '123'> // '1000000000123'
```

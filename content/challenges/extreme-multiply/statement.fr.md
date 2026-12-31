**Ce défi fait suite à [476 - Sum](https://tsch.js.org/476). Il est recommandé de terminer d’abord celui-ci et de partir de son code pour commencer ce défi.**

Implémentez un type `Multiply<A, B>` qui multiplie deux entiers non négatifs et renvoie leur produit sous forme de chaîne. Les nombres peuvent être fournis en string, number ou bigint.

Par exemple,

```ts
type T0 = Multiply<2, 3> // '6'
type T1 = Multiply<3, '5'> // '15'
type T2 = Multiply<'4', 10> // '40'
type T3 = Multiply<0, 16> // '0'
type T4 = Multiply<'13', '21'> // '273'
type T5 = Multiply<'43423', 321543n> // '13962361689'
```

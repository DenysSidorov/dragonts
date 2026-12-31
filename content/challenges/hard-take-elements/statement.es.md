Implementa un tipo `Take<N, Arr>` que devuelva los primeros `N` elementos de un array `Arr`. Si `N` es negativo, devuelve los últimos `|N|` elementos

Por ejemplo,

```ts
type T0 = Take<2, [1, 2, 3]> // [1, 2]
type T1 = Take<3, ['1', 2, true, false]> // ['1', 2, true]
type T2 = Take<-2, [1, 2, 3]> // [2, 3]
type T3 = Take<0, [1, 2, 3]> // []
type T4 = Take<5, [1, 2, 3]> // [1, 2, 3]
type T5 = Take<3, []> // []
```

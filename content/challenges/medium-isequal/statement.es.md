Implementa el operador de igualdad, que devuelve un booleano que indica si los dos tipos dados son iguales.

Por ejemplo:

```ts
type X1 = 1
type Y1 = 1
type T1 = IsEqual<X1, Y1> // expected to be true

type X2 = 1
type Y2 = 2
type T2 = IsEqual<X2, Y2> // expected to be false
```

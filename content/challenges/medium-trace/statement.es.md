La traza de una matriz cuadrada es la suma de los elementos de su diagonal principal. Sin embargo, es difícil calcular la suma con el sistema de tipos. Para simplificar, devuelve los elementos de la diagonal principal como una unión.

Por ejemplo:

```ts
type Arr = [
  [1,2],
  [3,4]
]
type Test = Trace<Arr> // expected to be 1 | 4
```

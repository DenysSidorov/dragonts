Implementa la función `Array.slice` de JavaScript en el sistema de tipos. `Slice<Arr, Start, End>` recibe tres argumentos. El resultado debe ser el subarray de `Arr` desde el índice `Start` hasta `End`. Los índices negativos se cuentan desde el final.

Por ejemplo

```ts
type Arr = [1, 2, 3, 4, 5]
type Result = Slice<Arr, 2, 4> // expected to be [3, 4]
```

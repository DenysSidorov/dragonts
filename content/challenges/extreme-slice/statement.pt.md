Implemente a função `Array.slice` do JavaScript no sistema de tipos. `Slice<Arr, Start, End>` recebe três argumentos. O resultado deve ser o subarray de `Arr` do índice `Start` até `End`. Índices negativos são contados a partir do fim.

Por exemplo

```ts
type Arr = [1, 2, 3, 4, 5]
type Result = Slice<Arr, 2, 4> // expected to be [3, 4]
```

Dada una tupla genérica `T extends unknown[]`, escribe un tipo que produzca todas las permutaciones de `T` como una unión.

Por ejemplo:

```ts
PermutationsOfTuple<[1, number, unknown]>
// Should return:
// | [1, number, unknown]
// | [1, unknown, number]
// | [number, 1, unknown]
// | [unknown, 1, number]
// | [number, unknown, 1]
// | [unknown, number ,1]
```

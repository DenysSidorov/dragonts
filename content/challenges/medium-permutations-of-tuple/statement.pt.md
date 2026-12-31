Dado um tipo de tupla genérico `T extends unknown[]`, escreva um tipo que produz todas as permutações de `T` como uma união.

Por exemplo:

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

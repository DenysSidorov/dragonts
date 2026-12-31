À partir d’un type tuple générique `T extends unknown[]`, écrivez un type qui produit toutes les permutations de `T` sous forme d’union.

Par exemple :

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

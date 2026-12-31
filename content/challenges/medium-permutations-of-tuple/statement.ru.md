Дан обобщённый кортеж `T extends unknown[]`. Напишите тип, который строит все перестановки `T` в виде объединения.

Например:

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

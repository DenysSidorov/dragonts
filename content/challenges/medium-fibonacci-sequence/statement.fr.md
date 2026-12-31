Implémentez un générique `Fibonacci<T>` qui prend un nombre `T` et renvoie le [nombre de Fibonacci](https://en.wikipedia.org/wiki/Fibonacci_number) correspondant.

La suite commence ainsi : 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144, ...

Par exemple

```ts
type Result1 = Fibonacci<3> // 2
type Result2 = Fibonacci<8> // 21
```

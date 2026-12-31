Implemente um genérico `Fibonacci<T>` que recebe um número `T` e retorna o [número de Fibonacci](https://en.wikipedia.org/wiki/Fibonacci_number) correspondente.

A sequência começa assim: 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144, ...

Por exemplo

```ts
type Result1 = Fibonacci<3> // 2
type Result2 = Fibonacci<8> // 21
```

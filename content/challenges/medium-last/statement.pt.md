> TypeScript 4.0 é recomendado para este desafio

Implemente um genérico `Last<T>` que recebe um array `T` e retorna o último elemento.

Por exemplo

```ts
type arr1 = ['a', 'b', 'c']
type arr2 = [3, 2, 1]

type tail1 = Last<arr1> // expected to be 'c'
type tail2 = Last<arr2> // expected to be 1
```

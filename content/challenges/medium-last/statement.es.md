> Para este reto se recomienda TypeScript 4.0

Implementa un genérico `Last<T>` que reciba un array `T` y devuelva su último elemento.

Por ejemplo

```ts
type arr1 = ['a', 'b', 'c']
type arr2 = [3, 2, 1]

type tail1 = Last<arr1> // expected to be 'c'
type tail2 = Last<arr2> // expected to be 1
```

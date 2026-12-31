Implementa un genérico `First<T>` que reciba un array `T` y devuelva el tipo de su primer elemento.

Por ejemplo:

```ts
type arr1 = ['a', 'b', 'c']
type arr2 = [3, 2, 1]

type head1 = First<arr1> // expected to be 'a'
type head2 = First<arr2> // expected to be 3
```

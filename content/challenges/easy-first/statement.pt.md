Implemente um genérico `First<T>` que recebe um array `T` e retorna o tipo do seu primeiro elemento.

Por exemplo:

```ts
type arr1 = ['a', 'b', 'c']
type arr2 = [3, 2, 1]

type head1 = First<arr1> // expected to be 'a'
type head2 = First<arr2> // expected to be 3
```

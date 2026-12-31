> TypeScript 4.0 é recomendado para este desafio

Implemente um genérico `Pop<T>` que recebe um array `T` e retorna um array sem o último elemento.

Por exemplo

```ts
type arr1 = ['a', 'b', 'c', 'd']
type arr2 = [3, 2, 1]

type re1 = Pop<arr1> // expected to be ['a', 'b', 'c']
type re2 = Pop<arr2> // expected to be [3, 2]
```

**Extra**: da mesma forma, você consegue implementar também `Shift`, `Push` e `Unshift`?

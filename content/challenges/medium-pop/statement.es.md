> Para este reto se recomienda TypeScript 4.0

Implementa un genérico `Pop<T>` que reciba un array `T` y devuelva un array sin su último elemento.

Por ejemplo

```ts
type arr1 = ['a', 'b', 'c', 'd']
type arr2 = [3, 2, 1]

type re1 = Pop<arr1> // expected to be ['a', 'b', 'c']
type re2 = Pop<arr2> // expected to be [3, 2]
```

**Extra**: del mismo modo, ¿puedes implementar también `Shift`, `Push` y `Unshift`?

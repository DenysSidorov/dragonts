Implementa el tipo de utilidad `If<C, T, F>`, que acepta una condición `C`, un valor `T` para el caso verdadero y un valor `F` para el caso falso. Se espera que `C` sea `true` o `false`, mientras que `T` y `F` pueden ser de cualquier tipo.

Por ejemplo:

```ts
type A = If<true, 'a', 'b'>  // expected to be 'a'
type B = If<false, 'a', 'b'> // expected to be 'b'
```

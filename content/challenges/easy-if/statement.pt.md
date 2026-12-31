Implemente o tipo utilitário `If<C, T, F>`, que aceita uma condição `C`, um valor `T` para o caso verdadeiro e um valor `F` para o caso falso. Espera-se que `C` seja `true` ou `false`, enquanto `T` e `F` podem ser de qualquer tipo.

Por exemplo:

```ts
type A = If<true, 'a', 'b'>  // expected to be 'a'
type B = If<false, 'a', 'b'> // expected to be 'b'
```

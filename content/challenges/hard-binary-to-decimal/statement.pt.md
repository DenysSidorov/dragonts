Implemente `BinaryToDecimal<S>`, que recebe um tipo de string exato `S` composto de 0 e 1 e retorna o tipo numérico exato correspondente a `S` lido como binário. Você pode supor que o tamanho de `S` é menor ou igual a 8 e que `S` não está vazio.

```ts
type Res1 = BinaryToDecimal<'10'>; // expected to be 2
type Res2 = BinaryToDecimal<'0011'>; // expected to be 3
```

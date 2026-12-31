Às vezes, ao trabalhar com literais numéricos, precisamos descartar (ou exigir) que o número fornecido seja um inteiro positivo.

Para isso, primeiro precisamos saber se o número é negativo.

Escreva uma função no nível dos tipos `IsNegativeNumber` que aceita um número `N` e retorna:

- `true` se `N` for negativo
- `false` se `N` for positivo
- `false` se `N` for `0`,
- `never` se `N` for `number`
- `never` se `N` for uma união

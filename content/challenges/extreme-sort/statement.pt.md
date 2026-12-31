Neste desafio, você deve ordenar arrays de números naturais em ordem crescente ou decrescente.

Exemplos em ordem crescente:

```ts
Sort<[]> // []
Sort<[1]> // [1]
Sort<[2, 4, 7, 6, 6, 6, 5, 8, 9]> //  [2, 4, 5, 6, 6, 6, 7, 8, 9]
```

O tipo `Sort` também deve aceitar um booleano. Quando for `true`, o resultado deve ficar em ordem decrescente. Alguns exemplos:

```ts
Sort<[3, 2, 1], true> // [3, 2, 1]
Sort<[3, 2, 0, 1, 0, 0, 0], true> // [3, 2, 1, 0, 0, 0, 0]
```

Desafios extras:
1. Aceite números naturais com mais de 15 dígitos.
2. Aceite números de ponto flutuante.

---
id: 15
title: Last of Array
lang: pt
level: medium
tags: array
origin: ghaiklor
---

## Desafio

> TypeScript 4.0 é recomendado para este desafio

Implemente um genérico `Last<T>` que recebe um array `T` e retorna o último elemento.

Por exemplo

```ts
type arr1 = ['a', 'b', 'c']
type arr2 = [3, 2, 1]

type tail1 = Last<arr1> // expected to be 'c'
type tail2 = Last<arr2> // expected to be 1
```

## Solução

Para obter o último elemento de um array, é preciso percorrer todos os elementos a partir da cabeça até encontrá-lo. É uma dica para usar [tipos de tupla variádicos](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types): temos um array e precisamos trabalhar com os elementos dele.

Conhecendo os tipos de tupla variádicos, a solução é bem óbvia. Precisamos pegar qualquer coisa na cabeça e o último elemento. Combinando isso com a [inferência de tipos em tipos condicionais](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types), fica fácil inferir o último elemento:

```ts
type Last<T extends any[]> = T extends [...infer X, infer L] ? L : never;
```

## Referências

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)

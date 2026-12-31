---
id: 533
title: Concat
lang: pt
level: easy
tags: array
origin: ghaiklor
---

## Desafio

Implemente a função `Array.concat` do JavaScript no sistema de tipos. O tipo recebe dois argumentos. O resultado deve ser um novo array com as entradas em ordem, da esquerda para a direita

Por exemplo:

```ts
type Result = Concat<[1], [2]> // expected to be [1, 2]
```

## Solução

Ao trabalhar com arrays no TypeScript, os tipos de tupla variádicos costumam salvar o dia em certas situações. Eles permitem usar o spread de forma genérica. Vou tentar explicar, aguente firme.

Esta é a implementação da concatenação de dois arrays em JavaScript:

```js
function concat(arr1, arr2) {
  return [...arr1, ...arr2];
}
```

Podemos usar o operador spread: pegar tudo o que há em `arr1` e colar em outro array. Podemos fazer o mesmo com `arr2`. A ideia principal é que ele percorre os elementos do array ou da tupla e os cola no lugar em que o operador é usado.

Os tipos de tupla variádicos permitem modelar o mesmo comportamento no sistema de tipos. Se queremos concatenar dois arrays genéricos, podemos retornar um novo array em que os dois vêm depois do operador spread:

```ts
type Concat<T, U> = [...T, ...U];
```

Mas recebemos o erro “A rest element type must be an array type.”. Vamos corrigi-lo avisando ao compilador que esses tipos são arrays:

```ts
type Concat<T extends unknown[], U extends unknown[]> = [...T, ...U];
```

## Referências

- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)

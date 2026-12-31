---
id: 14
title: First of Array
lang: pt
level: easy
tags: array
origin: ghaiklor
---

## Desafio

Implemente um genérico `First<T>` que recebe um array `T` e retorna o tipo do seu primeiro elemento.

Por exemplo:

```ts
type arr1 = ['a', 'b', 'c']
type arr2 = [3, 2, 1]

type head1 = First<arr1> // expected to be 'a'
type head2 = First<arr2> // expected to be 3
```

## Solução

A primeira coisa que pode vir à mente é usar tipos de busca e escrever apenas `T[0]`:

```ts
type First<T extends any[]> = T[0];
```

Mas há um caso-limite que precisamos tratar. Se passarmos um array vazio, `T[0]` não vai funcionar, porque não há elemento.

Então, antes de acessar o primeiro elemento do array, precisamos verificar se ele está vazio. Para isso, podemos usar os [tipos condicionais](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html) do TypeScript.

A ideia por trás deles é bem direta. Se o tipo pode ser atribuído ao tipo da condição, seguimos o ramo “true”; caso contrário, o ramo “false”.

Vamos verificar se o array está vazio: se estiver, não retornamos nada; caso contrário, retornamos o primeiro elemento:

```ts
type First<T extends any[]> = T extends [] ? never : T[0];
```

## Referências

- [Indexed Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)

---
id: 3057
title: Push
lang: pt
level: easy
tags: array
origin: ghaiklor
---

## Desafio

Implemente a versão genérica de ```Array.push```

Por exemplo:

```typescript
type Result = Push<[1, 2], '3'> // [1, 2, '3']
```

## Solução

Este é fácil mesmo. Para implementar um tipo que acrescenta um elemento a um array, precisamos fazer duas coisas: primeiro, obter todos os elementos do array; segundo, acrescentar mais um elemento a eles.

Para obter todos os elementos de um array, podemos usar tipos de tupla variádicos. Então vamos retornar um array com os mesmos elementos do tipo de entrada `T`:

```typescript
type Push<T, U> = [...T];
```

Recebemos o erro de compilação “A rest element type must be an array type”. Ele significa que não podemos usar um tipo de tupla variádico com tipos que não são arrays. Vamos acrescentar uma restrição genérica para mostrar que só trabalhamos com arrays:

```typescript
type Push<T extends unknown[], U> = [...T];
```

Agora temos uma cópia do array recebido no parâmetro de tipo `T`. Só falta acrescentar um elemento de `U`:

```typescript
type Push<T extends unknown[], U> = [...T, U];
```

Assim implementamos a operação push no sistema de tipos.

## Referências

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)

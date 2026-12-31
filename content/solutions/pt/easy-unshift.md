---
id: 3060
title: Unshift
lang: pt
level: easy
tags: array
origin: ghaiklor
---

## Desafio

Implemente a versão de tipos de ```Array.unshift```

Por exemplo:

```typescript
type Result = Unshift<[1, 2], 0> // [0, 1, 2]
```

## Solução

Este tem muito em comum com o [desafio Push](./easy-push.md). Lá usamos tipos de tupla variádicos para obter todos os elementos de um array.

Aqui fazemos praticamente a mesma coisa, mas em outra ordem. Primeiro, vamos pegar todos os elementos do array recebido:

```typescript
type Unshift<T, U> = [...T];
```

Com este trecho, recebemos o erro de compilação “A rest element type must be an array type”. Vamos corrigi-lo acrescentando uma restrição ao parâmetro de tipo:

```typescript
type Unshift<T extends unknown[], U> = [...T];
```

Agora temos o mesmo array que recebemos. Só precisamos acrescentar um elemento no começo da tupla. É o que vamos fazer:

```typescript
type Unshift<T extends unknown[], U> = [U, ...T];
```

Assim criamos uma função “unshift” no sistema de tipos!

## Referências

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Generic Constraints](https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-constraints)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)

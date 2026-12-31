---
id: 459
title: Flatten
lang: pt
level: medium
tags: array
origin: ghaiklor
---

## Desafio

Neste desafio, você precisa escrever um tipo que recebe um array e produz o tipo do array achatado.

Por exemplo:

```ts
type flatten = Flatten<[1, 2, [3, 4], [[[5]]]]> // [1, 2, 3, 4, 5]
```

## Solução

O caso base deste desafio é um array vazio. Quando recebemos um array vazio, retornamos um array vazio; ele já está achatado mesmo. Caso contrário, o próprio `T`:

```typescript
type Flatten<T> = T extends [] ? [] : T;
```

Mas, se `T` não for um array vazio, temos um array com elementos ou o próprio elemento. O que fazer quando é um array com elementos? Precisamos inferir um item dele e a cauda. Por enquanto, podemos só retornar os itens inferidos:

```typescript
type Flatten<T> = T extends []
  ? []
  : T extends [infer H, ...infer T]
  ? [H, T]
  : [T];
```

A propósito, preste atenção no caso em que não é um array com elementos. Significa que não é um array, então o tratamos como o próprio elemento e o retornamos embrulhado em uma tupla.

Conhecendo a cabeça e a cauda do array, podemos chamar `Flatten` recursivamente, várias vezes, passando esses itens inferidos. Assim, achatamos o item até que ele deixe de ser um array e retornamos o próprio item, `[T]`:

```typescript
type Flatten<T> = T extends []
  ? []
  : T extends [infer H, ...infer T]
  ? [...Flatten<H>, ...Flatten<T>]
  : [T];
```

## Referências

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)

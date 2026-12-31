---
id: 27958
title: CheckRepeatedTuple
lang: pt
level: medium
tags: array
origin: ghaiklor
---

## Desafio

Implemente o tipo `CheckRepeatedChars<T>`, que retorna se o tipo `T` contém membros repetidos

Por exemplo:

```ts
type CheckRepeatedTuple<[1, 2, 3]>   // false
type CheckRepeatedTuple<[1, 2, 1]>   // true
```

## Solução

A ideia deste desafio é verificar se a tupla contém elementos repetidos. Precisamos tirar cada elemento dela e verificar se ele se repete.

Dá para fazer isso inferindo o primeiro elemento e verificando se ele existe no resto da tupla. Então inferimos o primeiro elemento, `F`, e verificamos se ele estende a união `Rest[number]`.

```ts
type CheckRepeatedTuple<T extends unknown[]> = T extends [
  infer F,
  ...infer Rest,
]
  ? F extends Rest[number]
    ? true
    : false
  : false;
```

Se o primeiro elemento `F` existe em `Rest[number]`, ele está repetido, então retornamos `true`. Caso contrário, chamamos `CheckRepeatedTuple` de novo, recursivamente, com o resto da tupla, `Rest`, para repetir o processo de inferir o primeiro elemento da tupla passada.

```ts
type CheckRepeatedTuple<T extends unknown[]> = T extends [
  infer F,
  ...infer Rest,
]
  ? F extends Rest[number]
    ? true
    : CheckRepeatedTuple<Rest>
  : false;
```

## Referências

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)

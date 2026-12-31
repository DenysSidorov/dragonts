---
id: 25170
title: Replace First
lang: pt
level: medium
tags: infer array
origin: ghaiklor
---

## Desafio

Implemente o tipo ReplaceFirst<T, S, R>, que substitui por R a primeira ocorrência de S em uma tupla T. Se não houver S em T, o resultado deve ser T.

## Solução

Um desafio interessante. Vou explicá-lo passo a passo.

Começamos dividindo `T`: inferimos o primeiro item da lista e o resto e verificamos se ele `extends` o que queremos substituir, que é `S`. Se o elemento procurado estiver no começo da lista, nós o chamamos de `First` e retornamos `[First, ...Rest]`.

```typescript
type ReplaceFirst<T extends readonly unknown[], S, R> =
  T extends [infer FI, ...infer Rest] ?
     FI extends S ? [R, ...Rest] : T
```

Esta solução substitui a primeira correspondência, mas e se o elemento procurado estiver no meio ou no fim? Então precisamos percorrer cada elemento recursivamente. Quando ele não está no começo, seguimos pelo outro ramo, o da chamada recursiva, e passamos a `ReplaceFirst` os parâmetros `Rest, S, R`, para verificar cada elemento até achar o que corresponde.

```typescript
type ReplaceFirst<T extends readonly unknown[], S, R> = T extends [
  infer FI,
  ...infer Rest,
]
  ? FI extends S
    ? [R, ...Rest]
    : [FI, ...ReplaceFirst<Rest, S, R>]
  : T;
```

## Referências

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)

---
id: 10
title: Tuple to Union
lang: pt
level: medium
tags: infer tuple union
origin: ghaiklor
---

## Desafio

Implemente um genérico `TupleToUnion<T>` que converte os valores de uma tupla em uma união desses valores.

Por exemplo

```ts
type Arr = ['1', '2', '3']

type Test = TupleToUnion<Arr> // expected to be '1' | '2' | '3'
```

## Solução

Precisamos pegar todos os elementos de um array e convertê-los em uma união. Por sorte, o TypeScript já tem isso em seu sistema de tipos: os [tipos de busca](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-2-1.html#keyof-and-lookup-types).

Podemos usar a construção `T[number]` para obter a união de todos os elementos de `T`:

```ts
type TupleToUnion<T> = T[number];
```

Mas recebemos o erro “Type ‘number’ cannot be used to index type ‘T’”. Isso acontece porque não temos uma restrição sobre `T` dizendo ao compilador que ele é um array que pode ser indexado. Vamos corrigir isso acrescentando `extends unknown[]`:

```ts
type TupleToUnion<T extends unknown[]> = T[number];
```

## Referências

- [Lookup Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-2-1.html#keyof-and-lookup-types)

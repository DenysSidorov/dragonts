---
id: 16
title: Pop
lang: pt
level: medium
tags: array
origin: ghaiklor
---

## Desafio

> TypeScript 4.0 é recomendado para este desafio

Implemente um genérico `Pop<T>` que recebe um array `T` e retorna um array sem o último elemento.

Por exemplo

```ts
type arr1 = ['a', 'b', 'c', 'd']
type arr2 = [3, 2, 1]

type re1 = Pop<arr1> // expected to be ['a', 'b', 'c']
type re2 = Pop<arr2> // expected to be [3, 2]
```

**Extra**: da mesma forma, você consegue implementar também `Shift`, `Push` e `Unshift`?

## Solução

Precisamos dividir o array em duas partes: tudo da cabeça até o último elemento, e o próprio último elemento. Depois, podemos nos livrar do último elemento e retornar a outra parte.

Para isso, podemos usar [tipos de tupla variádicos](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types). Combinando-os com a [inferência de tipos em tipos condicionais](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types), podemos inferir as partes necessárias:

```ts
type Pop<T extends any[]> = T extends [...infer H, infer T] ? H : never;
```

Se `T` for atribuível a um tipo de array que pode ser dividido em duas partes, retornamos tudo, exceto o último elemento; caso contrário, `never`.

## Referências

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)

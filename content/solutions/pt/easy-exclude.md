---
id: 43
title: Exclude
lang: pt
level: easy
tags: built-in
origin: ghaiklor
---

## Desafio

Implemente o tipo embutido `Exclude<T, U>`

> Exclua de `T` os tipos que são atribuíveis a `U`

Por exemplo:

```ts
type Result = MyExclude<'a' | 'b' | 'c', 'a'> // 'b' | 'c'
```

## Solução

O detalhe importante aqui é saber que os tipos condicionais do TypeScript são [distributivos](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#distributive-conditional-types).

Assim, quando você escreve a construção `T extends U`, em que `T` é uma união, o que acontece de fato é que o TypeScript percorre a união `T` e aplica a condição a cada elemento.

Portanto, a solução é bem direta. Verificamos se `T` pode ser atribuído a `U` e, se puder, nós o pulamos:

```ts
type MyExclude<T, U> = T extends U ? never : T;
```

## Referências

- [Distributive Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#distributive-conditional-types)
